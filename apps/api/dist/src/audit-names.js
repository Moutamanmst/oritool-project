"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    try {
        const categories = await prisma.category.findMany({
            include: {
                parent: true,
                _count: { select: { products: true } }
            }
        });
        console.log('--- Category Audit ---');
        categories.forEach(c => {
            const parent = c.parent ? c.parent.name_en : 'ROOT';
            console.log(`[${c.slug}] EN: '${c.name_en}' | UK: '${c.name_uk}' | Parent: ${parent} | Products: ${c._count.products}`);
        });
        console.log('\n--- Product Audit (Barley/Soy) ---');
        const products = await prisma.product.findMany({
            where: {
                OR: [
                    { name_en: { contains: 'Barley', mode: 'insensitive' } },
                    { name_uk: { contains: 'Ячмінь', mode: 'insensitive' } },
                    { name_en: { contains: 'Soy', mode: 'insensitive' } },
                    { name_uk: { contains: 'Соя', mode: 'insensitive' } },
                    { name_uk: { contains: 'Соєв', mode: 'insensitive' } }
                ]
            },
            include: { category: true }
        });
        products.forEach(p => {
            console.log(`[Product] ${p.name_en} / ${p.name_uk} (Cat: ${p.category.slug})`);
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
//# sourceMappingURL=audit-names.js.map