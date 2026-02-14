
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    // 1. Find Category
    const cat = await prisma.category.findFirst({
        where: {
            OR: [
                { slug: 'flour-groats' },
                { name_en: 'Flour & Groats' },
                { name_uk: 'Борошно та Крупи' }
            ]
        },
        include: {
            products: true,
            children: {
                include: { products: true }
            }
        }
    });

    if (!cat) {
        console.log('Category "Flour & Groats" not found!');
        // List all categories to see what we have
        const all = await prisma.category.findMany();
        console.log('Available categories:', all.map(c => `${c.name_en} (${c.slug})`));
        return;
    }

    console.log(`Found category: ${cat.name_en} (${cat.slug})`);
    console.log(`Direct Products: ${cat.products.length}`);
    cat.products.forEach(p => console.log(` - ${p.name_en}`));

    console.log(`Children: ${cat.children.length}`);
    cat.children.forEach(c => {
        console.log(` Child: ${c.name_en} (${c.slug}) - ${c.products.length} products`);
        c.products.forEach(p => console.log(`   - ${p.name_en}`));
    });
}

main()
    .catch(e => console.error(e))
    .finally(async () => {
        await prisma.$disconnect();
    });
