
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    const products = await prisma.product.findMany({
        where: {
            slug: {
                in: ['wheat-product-1', 'corn-product-1', 'poultry-product-1']
            }
        },
        select: {
            id: true,
            slug: true,
            name_en: true,
            images: true,
        },
    });

    console.log('Total products found:', await prisma.product.count());
    console.log('Sample products:', JSON.stringify(products, null, 2));
}

main()
    .catch(e => console.error(e))
    .finally(async () => {
        await prisma.$disconnect();
    });
