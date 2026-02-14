
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const PREFERRED_NAMES_UK = {
    'wheat': 'Пшениця',
    'corn': 'Кукурудза',
    'barley': 'Ячмінь',
    'sunflower-oil': 'Соняшникова олія',
    'rapeseed-oil': 'Ріпакова олія',
    'soybeans': 'Соєві боби та продукти', // Use user's exact phrase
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
            const desiredNameUK = PREFERRED_NAMES_UK[cat.slug as keyof typeof PREFERRED_NAMES_UK];
            if (!desiredNameUK) continue; // Skip if not one of the 11

            console.log(`Consolidating '${cat.slug}' products...`);

            if (cat.products.length === 0) {
                // Create one if 0? Actually restore script should have handled this, but let's assume >0
                console.log(`  No products found.`);
                continue;
            }

            // Pick a winner (e.g. the one with the shortest name, or just the first one)
            // Or prioritize one that matches the desired name closest
            let winner = cat.products[0];
            const sorted = cat.products.sort((a, b) => a.name_en.length - b.name_en.length);
            winner = sorted[0]; // Pick shortest name usually implies generic

            // Update Winner
            await prisma.product.update({
                where: { id: winner.id },
                data: {
                    name_uk: desiredNameUK,
                    name_en: PREFERRED_NAMES_EN[cat.slug as keyof typeof PREFERRED_NAMES_EN],
                    name_ru: PREFERRED_NAMES_EN[cat.slug as keyof typeof PREFERRED_NAMES_EN],
                    name_ar: PREFERRED_NAMES_EN[cat.slug as keyof typeof PREFERRED_NAMES_EN],
                    // Description should already be set by previous script
                }
            });
            console.log(`  Kept & Renamed: ${winner.id} -> ${desiredNameUK}`);

            // Delete Losers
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

    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
