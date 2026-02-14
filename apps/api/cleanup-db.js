
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const slugsToDelete = ['oils', 'farm', 'flour-groats'];

    console.log(`Deleting categories: ${slugsToDelete.join(', ')}`);

    const result = await prisma.category.deleteMany({
        where: {
            slug: {
                in: slugsToDelete
            }
        }
    });

    console.log(`Deleted ${result.count} categories.`);
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
