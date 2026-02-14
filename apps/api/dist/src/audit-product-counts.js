"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    try {
        const categories = await prisma.category.findMany({
            include: {
                products: true
            }
        });
        console.log('--- Product Counts per Category ---');
        categories.forEach(c => {
            console.log(`[${c.slug}] Products ({${c.products.length}}):`);
            c.products.forEach(p => {
                console.log(`  - ${p.name_en} / ${p.name_uk} (ID: ${p.id})`);
            });
        });
    }
    catch (e) {
        console.error(e);
    }
    finally {
        await prisma.$disconnect();
    }
}
main();
//# sourceMappingURL=audit-product-counts.js.map