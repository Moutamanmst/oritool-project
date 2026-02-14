"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    try {
        const parents = ['grains', 'oils', 'farm', 'grocery', 'oilseeds-oils', 'farm-products'];
        const categories = await prisma.category.findMany({
            where: {
                slug: { in: parents }
            }
        });
        console.log('--- Searching for Parents ---');
        categories.forEach(c => {
            console.log(`FOUND: [${c.name_en}] Slug: ${c.slug} ID: ${c.id}`);
        });
        const all = await prisma.category.findMany();
        console.log(`Total Categories: ${all.length}`);
    }
    catch (e) {
        console.error(e);
    }
    finally {
        await prisma.$disconnect();
    }
}
main();
//# sourceMappingURL=find-parents.js.map