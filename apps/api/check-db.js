
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const roots = await prisma.category.findMany({
        where: { parentId: null },
        include: { children: true }
    });

    console.log("ROOT CATEGORIES:");
    roots.forEach(r => {
        console.log(`- ${r.name_en} (slug: ${r.slug}, id: ${r.id})`);
        if (r.children && r.children.length > 0) {
            console.log(`  Children: ${r.children.map(c => c.slug).join(', ')}`);
        } else {
            console.log("  (No children)");
        }
    });

    const wheat = await prisma.category.findUnique({ where: { slug: 'wheat' } });
    console.log("\nCHEAT CHECK (Wheat):", wheat);
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
