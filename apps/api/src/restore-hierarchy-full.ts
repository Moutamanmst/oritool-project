
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const HIERARCHY = {
    'grains': {
        name_en: 'Grains',
        name_uk: 'Зернові',
        image: '/images/groups/grains.jpg',
        children: ['wheat', 'corn', 'barley', 'soybeans']
    },
    'oils': {
        name_en: 'Oils',
        name_uk: 'Олія',
        image: '/images/groups/oils.png',
        children: ['sunflower-oil', 'rapeseed-oil']
    },
    'farm': {
        name_en: 'Farm Products',
        name_uk: 'Фермерські продукти',
        image: '/images/groups/farm.jpg',
        children: ['poultry', 'eggs', 'honey']
    },
    'grocery': {
        name_en: 'Grocery',
        name_uk: 'Бакалія',
        image: '/images/groups/grocery.jpg',
        children: ['sugar', 'flour-groats']
    }
};

const IMAGES = {
    'wheat': 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=800',
    'corn': 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&q=80&w=800',
    'barley': 'https://images.unsplash.com/photo-1595855739886-f495d43e5365?auto=format&fit=crop&q=80&w=800',
    'soybeans': 'https://images.unsplash.com/photo-1627916607164-7b95029a544a?auto=format&fit=crop&q=80&w=800',
    'sunflower-oil': 'https://images.unsplash.com/photo-1620863073740-4bd0139b4b0e?auto=format&fit=crop&q=80&w=800',
    'rapeseed-oil': 'https://images.unsplash.com/photo-1558137623-ce933996c730?auto=format&fit=crop&q=80&w=800',
    'poultry': 'https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?auto=format&fit=crop&q=80&w=800',
    'eggs': 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&q=80&w=800',
    'honey': 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=800',
    'sugar': 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?auto=format&fit=crop&q=80&w=800',
    'flour-groats': 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'
};

async function main() {
    try {
        console.log('Restoring Hierarchy and Images...');

        for (const [parentSlug, data] of Object.entries(HIERARCHY)) {
            // 1. Upsert Parent
            const parent = await prisma.category.upsert({
                where: { slug: parentSlug },
                update: {
                    image: data.image
                },
                create: {
                    slug: parentSlug,
                    name_en: data.name_en,
                    name_uk: data.name_uk,
                    name_ru: data.name_en,
                    name_ar: data.name_en,
                    image: data.image
                }
            });
            console.log(`Parent: ${parent.name_en} (${parent.slug})`);

            // 2. Link Children
            for (const childSlug of data.children) {
                // Check if child exists (it should, from previous step)
                // We use updateMany to avoid error if unique constraint fails or if slug changed, though findUnique is better
                const child = await prisma.category.findUnique({ where: { slug: childSlug } });

                if (child) {
                    await prisma.category.update({
                        where: { id: child.id },
                        data: {
                            parentId: parent.id,
                            image: IMAGES[childSlug as keyof typeof IMAGES] || child.image
                        }
                    });
                    console.log(`  Linked Child: ${child.name_en} -> ${parent.name_en}`);
                } else {
                    console.log(`  WARNING: Child '${childSlug}' not found!`);
                }
            }
        }

        // Cleanup: Removing 'oilseeds-oils' if it exists and 'oils' was created separately
        // Actually, if 'oilseeds-oils' exists, it might be a duplicate or old parent. 
        // We leave it for now to avoid accidental deletion of random things.

        console.log('Hierarchy Restoration Complete.');

    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
