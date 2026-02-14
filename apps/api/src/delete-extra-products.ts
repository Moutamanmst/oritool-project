
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    try {
        // User said: "barley, soybeans and products are extra"
        // Interpreted as: The generic products named "Barley" and "Soybeans & Products"
        // that exist alongside the specific types (Feed, Malting / Meal, Beans).

        const targets = [
            'Barley', // The generic one
            'Soybeans & Products' // The generic one
        ];

        console.log(`Deleting extra products with names in: ${targets.join(', ')}`);

        // We delete by English name to be safe, assuming exact match from audit
        const { count } = await prisma.product.deleteMany({
            where: {
                name_en: { in: targets }
            }
        });

        console.log(`Deleted ${count} products.`);

    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
