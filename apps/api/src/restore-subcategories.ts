
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const HIERARCHY = {
    'grains': [
        { slug: 'wheat', name_en: 'Wheat', name_uk: 'Пшениця' },
        { slug: 'corn', name_en: 'Corn', name_uk: 'Кукурудза' },
        { slug: 'barley', name_en: 'Barley', name_uk: 'Ячмінь' },
        { slug: 'soybeans', name_en: 'Soybeans & Products', name_uk: 'Соєві боби та продукти' }
    ],
    'oils': [
        { slug: 'sunflower-oil', name_en: 'Sunflower Oil', name_uk: 'Соняшникова олія' },
        { slug: 'rapeseed-oil', name_en: 'Rapeseed Oil', name_uk: 'Ріпакова олія' }
    ],
    'farm': [ // farm-products slug might vary, checking 'farm' or 'farm-products'
        { slug: 'poultry', name_en: 'Poultry Meat', name_uk: 'М’ясо птиці' },
        { slug: 'eggs', name_en: 'Eggs', name_uk: 'Яйця' },
        { slug: 'honey', name_en: 'Honey', name_uk: 'Мед' }
    ],
    'grocery': [
        { slug: 'sugar', name_en: 'Sugar', name_uk: 'Цукор' },
        { slug: 'flour-groats', name_en: 'Flour & Groats', name_uk: 'Борошно та Крупи' }
    ]
};

async function main() {
    try {
        for (const [parentSlug, children] of Object.entries(HIERARCHY)) {
            // Find parent
            // 'farm' might be 'farm-products' in DB, check both or fuzzy
            let parent = await prisma.category.findUnique({ where: { slug: parentSlug } });
            if (!parent && parentSlug === 'farm') {
                parent = await prisma.category.findFirst({ where: { slug: { contains: 'farm' } } });
            }

            if (!parent) {
                console.log(`Skipping parent '${parentSlug}' - not found.`);
                continue;
            }

            console.log(`Processing Parent: ${parent.name_en} (${parent.id})`);

            for (const childDef of children) {
                // Upsert Child Category
                const child = await prisma.category.upsert({
                    where: { slug: childDef.slug },
                    update: { parentId: parent.id },
                    create: {
                        slug: childDef.slug,
                        name_en: childDef.name_en,
                        name_uk: childDef.name_uk,
                        name_ru: childDef.name_en, // Fallback
                        name_ar: childDef.name_en, // Fallback
                        parentId: parent.id
                    }
                });
                console.log(`  Ensured child '${child.name_en}' (${child.id})`);

                // Move products containing child name from Parent to Child
                // We search for products currently in Parent (or generally unassigned?) that match keywords
                // Actually, they are currently in Parent.

                const keywords = [childDef.name_en, childDef.name_uk, childDef.slug.replace('-', ' ')];

                // OR condition for keywords
                const orConditions = keywords.map(k => ({
                    OR: [
                        { name_en: { contains: k, mode: 'insensitive' } },
                        { name_uk: { contains: k, mode: 'insensitive' } }
                    ]
                }));

                // Combine to find products: In parent AND (matches keyword)
                const products = await prisma.product.findMany({
                    where: {
                        categoryId: parent.id,
                        OR: [
                            { name_en: { contains: childDef.name_en, mode: 'insensitive' } },
                            { name_uk: { contains: childDef.name_uk, mode: 'insensitive' } },
                            // Special case for 'flour' matching 'Wheat Flour' -> correct
                            // Special case: 'Corn' matching 'Corn Flour' -> might go to Corn instead of Flour?
                            // Order matters in hierarchy definition if overlap exists.
                            // But here: Flour & Groats is separate logic.
                        ]
                    }
                });

                if (products.length > 0) {
                    const updated = await prisma.product.updateMany({
                        where: {
                            id: { in: products.map(p => p.id) }
                        },
                        data: { categoryId: child.id }
                    });
                    console.log(`    Moved ${updated.count} products to '${child.name_en}'`);
                }
            }
        }
        console.log('Restoration complete.');

    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
