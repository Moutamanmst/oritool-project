"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
const prisma = new client_1.PrismaClient();
async function main() {
    const product = await prisma.product.findUnique({
        where: { slug: 'lentils' },
        include: {
            category: true
        }
    });
    if (!product) {
        console.log('❌ Продукт не знайдений в базі!');
        return;
    }
    console.log('✅ Продукт знайдений:');
    console.log(`   ID: ${product.id}`);
    console.log(`   Slug: ${product.slug}`);
    console.log(`   Назва: ${product.name_uk}`);
    console.log(`   Категорія: ${product.category.name_uk} (${product.category.slug})`);
    console.log(`   Зображення: ${product.images ? JSON.stringify(product.images) : 'null'}`);
    console.log(`   Створено: ${product.createdAt}`);
    console.log(`   Оновлено: ${product.updatedAt}`);
    const grainsProducts = await prisma.product.findMany({
        where: {
            category: {
                slug: 'grains'
            }
        },
        select: {
            slug: true,
            name_uk: true,
        }
    });
    console.log(`\n📦 Продукти в категорії 'grains': ${grainsProducts.length}`);
    grainsProducts.forEach((p, i) => {
        console.log(`   ${i + 1}. ${p.name_uk} (${p.slug})`);
    });
}
main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
//# sourceMappingURL=test-api-response.js.map