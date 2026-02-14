
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    try {
        const unwanted = ['oilseeds-oils'];

        console.log(`Deleting unwanted categories: ${unwanted.join(', ')}`);

        const { count } = await prisma.category.deleteMany({
            where: {
                slug: { in: unwanted }
            }
        });

        console.log(`Deleted ${count} categories.`);

    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
