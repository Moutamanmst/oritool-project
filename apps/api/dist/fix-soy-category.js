"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
const prisma = new client_1.PrismaClient();
async function main() {
    const grains = await prisma.category.findUnique({ where: { slug: 'grains' } });
    const soybeans = await prisma.category.findUnique({ where: { slug: 'soybeans' } });
    if (!grains || !soybeans) {
        console.error('Не знайдено категорії!');
        return;
    }
    const soy = await prisma.product.findUnique({
        where: { slug: 'soy' },
        include: { category: true }
    });
    if (soy) {
        if (soy.categoryId !== soybeans.id) {
            console.log(`Переміщую "Соя" з категорії "${soy.category.name_uk}" в "Соєві боби"...`);
            await prisma.product.update({
                where: { slug: 'soy' },
                data: { categoryId: soybeans.id }
            });
            console.log('✅ Виправлено!');
        }
        else {
            console.log('✅ "Соя" вже в правильній категорії');
        }
    }
    const wrongSoyProducts = await prisma.product.findMany({
        where: {
            categoryId: grains.id,
            OR: [
                { name_uk: { contains: 'Соєві', mode: 'insensitive' } },
                { name_en: { contains: 'Soybeans', mode: 'insensitive' } }
            ]
        }
    });
    if (wrongSoyProducts.length > 0) {
        console.log(`\nЗнайдено ${wrongSoyProducts.length} продуктів з "соя" в категорії Зернові:`);
        for (const p of wrongSoyProducts) {
            console.log(`  • ${p.name_uk} (${p.slug})`);
            if (p.slug !== 'soy') {
                await prisma.product.update({
                    where: { id: p.id },
                    data: { categoryId: soybeans.id }
                });
                console.log(`    → Переміщено в "Соєві боби"`);
            }
        }
    }
    const grainsProducts = await prisma.product.findMany({
        where: { categoryId: grains.id },
        select: { name_uk: true, slug: true }
    });
    const soybeansProducts = await prisma.product.findMany({
        where: { categoryId: soybeans.id },
        select: { name_uk: true, slug: true }
    });
    console.log(`\n📊 Фінальний стан:`);
    console.log(`\n🌾 Зернові (${grainsProducts.length}):`);
    grainsProducts.forEach(p => console.log(`   • ${p.name_uk}`));
    console.log(`\n🌱 Соєві боби (${soybeansProducts.length}):`);
    soybeansProducts.forEach(p => console.log(`   • ${p.name_uk}`));
}
main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
//# sourceMappingURL=fix-soy-category.js.map