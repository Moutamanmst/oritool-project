
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    // 1. Find Soybeans
    const soy = await prisma.category.findFirst({
        where: { slug: 'soybeans' }
    });

    // 2. Find Grains Parent
    const grains = await prisma.category.findUnique({
        where: { slug: 'grains' }
    });

    if (!soy || !grains) {
        console.error('Soy or Grains not found');
        return;
    }

    // 3. Update Soy parent to Grains
    await prisma.category.update({
        where: { id: soy.id },
        data: { parentId: grains.id }
    });

    console.log(`Updated ${soy.name_en} to be child of ${grains.name_en}`);
}

main()
    .catch(e => console.error(e))
    .finally(async () => {
        await prisma.$disconnect();
    });
