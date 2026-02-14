
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    try {
        const suspects = ['groceries', 'oil', 'oils', 'grocery'];

        const categories = await prisma.category.findMany({
            where: {
                slug: { in: suspects }
            },
            include: {
                _count: {
                    select: { products: true, children: true }
                }
            }
        });

        console.log('--- Suspect Categories ---');
        categories.forEach(c => {
            console.log(`[${c.slug}] ID: ${c.id}`);
            console.log(`   Products: ${c._count.products}`);
            console.log(`   Children: ${c._count.children}`);
        });

    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
