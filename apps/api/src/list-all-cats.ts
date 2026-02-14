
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

        console.log('--- All Categories ---');
        categories.forEach(c => {
            const type = c.parentId ? 'Subcategory' : 'Parent';
            const parentName = c.parent ? c.parent.slug : 'ROOT';
            console.log(`[${c.slug}] Type: ${type} | Parent: ${parentName} | Products: ${c._count.products} | Children: ${c._count.children}`);
        });

    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
