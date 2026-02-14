
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    // Find Soybeans category
    const soy = await prisma.category.findFirst({
        where: {
            OR: [
                { name_en: 'Soybeans & Products' },
                { name_uk: 'Соєві боби та продукти' }
            ]
        }
    });

    if (!soy) {
        console.log('Soybeans category not found');
        return;
    }

    // Update parent to null
    await prisma.category.update({
        where: { id: soy.id },
        data: { parentId: null }
    });

    console.log(`Updated ${soy.name_en}: Parent removed.`);
}

main()
    .catch(e => console.error(e))
    .finally(async () => {
        await prisma.$disconnect();
    });
