
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    try {
        const categories = await prisma.category.findMany({
            include: {
                parent: true,
                _count: { select: { products: true, children: true } }
            }
        });

        console.log('--- Hierarchy Check ---');
        categories.forEach(c => {
            const parentName = c.parent ? c.parent.name_en : 'ROOT';
            console.log(`[${c.name_en}] (${c.slug}) -> Parent: ${parentName} | Products: ${c._count.products}`);
        });

    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
