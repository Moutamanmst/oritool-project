
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    try {
        const toDelete = ['groceries', 'oil'];

        const result = await prisma.category.deleteMany({
            where: {
                slug: { in: toDelete }
            }
        });

        console.log(`Deleted ${result.count} categories.`);

    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
