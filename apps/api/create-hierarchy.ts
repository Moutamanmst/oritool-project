
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const groups = [
    {
        name_en: 'Grains',
        name_uk: 'Зернові',
        name_ru: 'Зерновые',
        name_ar: 'الحبوب',
        children: ['Wheat', 'Corn', 'Barley', 'Flour & Groats']
    },
    {
        name_en: 'Oils',
        name_uk: 'Олія',
        name_ru: 'Масла',
        name_ar: 'الزيوت',
        children: ['Sunflower Oil', 'Rapeseed Oil', 'Soybeans & Products'] // Soy often grouped here or separately
    },
    {
        name_en: 'Farm Products',
        name_uk: 'Фермерська Продукція',
        name_ru: 'Фермерская Продукция',
        name_ar: 'المنتجات الزراعية',
        children: ['Poultry Meat', 'Eggs', 'Honey']
    },
    {
        name_en: 'Grocery',
        name_uk: 'Бакалія',
        name_ru: 'Бакалея',
        name_ar: 'البقالة',
        children: ['Sugar']
    }
];

async function main() {
    for (const group of groups) {
        console.log(`Processing Group: ${group.name_en}`);

        // 1. Create or Find Parent Category
        const slug = group.name_en.toLowerCase().replace(/ /g, '-');

        const parent = await prisma.category.upsert({
            where: { slug },
            update: {
                name_en: group.name_en,
                name_uk: group.name_uk,
                name_ru: group.name_ru,
                name_ar: group.name_ar,
            },
            create: {
                slug,
                name_en: group.name_en,
                name_uk: group.name_uk,
                name_ru: group.name_ru,
                name_ar: group.name_ar,
                sortOrder: -10 // Show first?
            }
        });

        console.log(`Parent Category: ${parent.name_en} (${parent.id})`);

        // 2. Link Children
        for (const childName of group.children) {
            const child = await prisma.category.findFirst({
                where: {
                    OR: [
                        { name_en: { equals: childName, mode: 'insensitive' } },
                        { name_en: { contains: childName, mode: 'insensitive' } }
                    ]
                }
            });

            if (child) {
                await prisma.category.update({
                    where: { id: child.id },
                    data: { parentId: parent.id }
                });
                console.log(`Linked ${child.name_en} -> ${parent.name_en}`);
            } else {
                console.warn(`Child category not found: ${childName}`);
            }
        }
    }
}

main()
    .catch(e => console.error(e))
    .finally(async () => {
        await prisma.$disconnect();
    });
