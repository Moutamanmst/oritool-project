
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    try {
        const categories = await prisma.category.findMany({
            include: {
                _count: {
                    select: { products: true }
                }
            }
        });

        const roots = categories.filter(c => !c.parentId);
        const children = categories.filter(c => c.parentId);

        console.log('--- ROOT Categories (Parents) ---');
        roots.forEach(c => {
            console.log(`[${c.name_en}] Products: ${c._count.products}`);
        });

        console.log('\n--- CHILD Categories (Subcategories) ---');
        children.forEach(c => {
            console.log(`[${c.name_en}] Parent: ${c.parentId} | Products: ${c._count.products}`);
        });

    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
