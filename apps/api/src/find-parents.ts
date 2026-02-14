
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    try {
        const parents = ['grains', 'oils', 'farm', 'grocery', 'oilseeds-oils', 'farm-products'];

        const categories = await prisma.category.findMany({
            where: {
                slug: { in: parents }
            }
        });

        console.log('--- Searching for Parents ---');
        categories.forEach(c => {
            console.log(`FOUND: [${c.name_en}] Slug: ${c.slug} ID: ${c.id}`);
        });

        const all = await prisma.category.findMany();
        console.log(`Total Categories: ${all.length}`);

    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
