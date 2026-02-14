"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const PREFERRED_NAMES_UK = {
    'wheat': 'Пшениця',
    'corn': 'Кукурудза',
    'barley': 'Ячмінь',
    'sunflower-oil': 'Соняшникова олія',
    'rapeseed-oil': 'Ріпакова олія',
    'soybeans': 'Соєві боби та продукти',
    'sugar': 'Цукор',
    'flour-groats': 'Борошно та Крупи',
    'poultry': 'М’ясо птиці',
    'eggs': 'Яйця',
    'honey': 'Мед'
};
const PREFERRED_NAMES_EN = {
    'wheat': 'Wheat',
    'corn': 'Corn',
    'barley': 'Barley',
    'sunflower-oil': 'Sunflower Oil',
    'rapeseed-oil': 'Rapeseed Oil',
    'soybeans': 'Soybeans & Products',
    'sugar': 'Sugar',
    'flour-groats': 'Flour & Groats',
    'poultry': 'Poultry Meat',
    'eggs': 'Eggs',
    'honey': 'Honey'
};
async function main() {
    try {
        const categories = await prisma.category.findMany({
            include: { products: true }
        });
        for (const cat of categories) {
            const desiredNameUK = PREFERRED_NAMES_UK[cat.slug];
            if (!desiredNameUK)
                continue;
            console.log(`Consolidating '${cat.slug}' products...`);
            if (cat.products.length === 0) {
                console.log(`  No products found.`);
                continue;
            }
            let winner = cat.products[0];
            const sorted = cat.products.sort((a, b) => a.name_en.length - b.name_en.length);
            winner = sorted[0];
            await prisma.product.update({
                where: { id: winner.id },
                data: {
                    name_uk: desiredNameUK,
                    name_en: PREFERRED_NAMES_EN[cat.slug],
                    name_ru: PREFERRED_NAMES_EN[cat.slug],
                    name_ar: PREFERRED_NAMES_EN[cat.slug],
                }
            });
            console.log(`  Kept & Renamed: ${winner.id} -> ${desiredNameUK}`);
            const losers = cat.products.filter(p => p.id !== winner.id);
            if (losers.length > 0) {
                const { count } = await prisma.product.deleteMany({
                    where: {
                        id: { in: losers.map(p => p.id) }
                    }
                });
                console.log(`  Deleted ${count} extra variants.`);
            }
        }
    }
    catch (e) {
        console.error(e);
    }
    finally {
        await prisma.$disconnect();
    }
}
main();
//# sourceMappingURL=consolidate-products.js.map