
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const GRAINS_STRUCTURE = {
    'wheat': {
        name_en: 'Wheat',
        name_uk: 'Пшениця',
        image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=800'
    },
    'corn': {
        name_en: 'Corn',
        name_uk: 'Кукурудза',
        image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&q=80&w=800'
    },
    'barley': {
        name_en: 'Barley',
        name_uk: 'Ячмінь',
        image: 'https://images.unsplash.com/photo-1595855739886-f495d43e5365?auto=format&fit=crop&q=80&w=800'
    },
    'soybeans': {
        name_en: 'Soybeans & Products',
        name_uk: 'Соєві боби та продукти',
        image: 'https://images.unsplash.com/photo-1627916607164-7b95029a544a?auto=format&fit=crop&q=80&w=800'
    }
};

async function main() {
    try {
        // 1. Get Parent Grains
        const grains = await prisma.category.findUnique({
            where: { slug: 'grains' }
        });

        if (!grains) throw new Error("Grains category not found");

        console.log(`Parent: ${grains.name_en}`);

        // 2. Re-create Subcategories and Move Products
        for (const [slug, meta] of Object.entries(GRAINS_STRUCTURE)) {
            // Upsert Category
            const subcat = await prisma.category.upsert({
                where: { slug },
                update: {
                    parentId: grains.id,
                    image: meta.image
                },
                create: {
                    slug,
                    name_en: meta.name_en,
                    name_uk: meta.name_uk,
                    name_ru: meta.name_en,
                    name_ar: meta.name_en,
                    parentId: grains.id,
                    image: meta.image
                }
            });
            console.log(`  Restored Category: ${subcat.name_en}`);

            // Find Product in Grains that matches this name/type
            // We know we renamed them to match the category name in consolidate-products.ts
            // So we can search by name_en or name_uk
            const product = await prisma.product.findFirst({
                where: {
                    categoryId: grains.id, // Currently in Grains
                    OR: [
                        { name_en: meta.name_en },
                        // Check partial for Soybeans since name might vary slightly? 
                        // Actually consolidate script set exact names.
                        { name_en: slug === 'soybeans' ? "Soybeans & Products" : meta.name_en }
                    ]
                }
            });

            if (product) {
                await prisma.product.update({
                    where: { id: product.id },
                    data: { categoryId: subcat.id }
                });
                console.log(`    Moved Product '${product.name_en}' to '${subcat.name_en}'`);
            } else {
                console.log(`    WARNING: Product for '${slug}' not found in Grains!`);
            }
        }

    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
