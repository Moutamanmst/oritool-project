"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
const prisma = new client_1.PrismaClient();
async function main() {
    const newProductSlugs = [
        'lentils', 'hummus', 'peas', 'rice', 'beans', 'kidney-beans',
        'dry-milk', 'pasta-spaghetti', 'soy', 'urea',
        'nutella-chocolate', 'juices', 'energy-drink', 'beef-lamb'
    ];
    console.log('🔍 Перевірка нових продуктів:\n');
    const products = await prisma.product.findMany({
        where: {
            slug: { in: newProductSlugs }
        },
        select: {
            slug: true,
            name_uk: true,
            name_en: true,
            category: {
                select: {
                    name_uk: true,
                    slug: true,
                }
            }
        },
        orderBy: {
            name_uk: 'asc'
        }
    });
    if (products.length === 0) {
        console.log('❌ Продукти НЕ знайдені в базі даних!');
        console.log('Потрібно додати їх заново.\n');
    }
    else {
        console.log(`✅ Знайдено ${products.length} з ${newProductSlugs.length} продуктів:\n`);
        const byCategory = {};
        products.forEach(p => {
            const catName = p.category.name_uk;
            if (!byCategory[catName]) {
                byCategory[catName] = [];
            }
            byCategory[catName].push(p);
        });
        Object.entries(byCategory).forEach(([catName, prods]) => {
            console.log(`📦 ${catName} (${prods.length}):`);
            prods.forEach(p => {
                console.log(`   • ${p.name_uk}`);
            });
            console.log('');
        });
        const foundSlugs = products.map(p => p.slug);
        const missing = newProductSlugs.filter(s => !foundSlugs.includes(s));
        if (missing.length > 0) {
            console.log(`\n⚠️ Відсутні продукти (${missing.length}):`);
            missing.forEach(s => console.log(`   • ${s}`));
        }
    }
}
main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
//# sourceMappingURL=verify-new-products.js.map