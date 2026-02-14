
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    // 1. Find Flour Category
    const flour = await prisma.category.findUnique({
        where: { slug: 'flour-groats' }
    });

    // 2. Find Grocery Parent
    const grocery = await prisma.category.findUnique({
        where: { slug: 'grocery' }
    });

    if (!flour || !grocery) {
        console.error('Flour or Grocery not found');
        return;
    }

    // 3. Link
    await prisma.category.update({
        where: { id: flour.id },
        data: { parentId: grocery.id }
    });

    console.log(`Updated ${flour.name_en} to be child of ${grocery.name_en}`);
}

main()
    .catch(e => console.error(e))
    .finally(async () => {
        await prisma.$disconnect();
    });
