"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
const prisma = new client_1.PrismaClient();
async function main() {
    const products = await prisma.product.findMany({
        where: {
            slug: {
                in: ['lentils', 'hummus', 'peas', 'rice', 'beans', 'kidney-beans', 'dry-milk', 'pasta-spaghetti', 'soy', 'urea', 'nutella-chocolate', 'juices', 'energy-drink', 'beef-lamb']
            }
        },
        select: {
            slug: true,
            name_uk: true,
            images: true,
            category: {
                select: {
                    name_uk: true,
                    slug: true,
                }
            }
        }
    });
    console.log(`Перевірка ${products.length} продуктів:\n`);
    products.forEach((p) => {
        const hasImages = p.images && Array.isArray(p.images) && p.images.length > 0;
        console.log(`${p.name_uk}`);
        console.log(`  Категорія: ${p.category.name_uk} (${p.category.slug})`);
        console.log(`  Картинки: ${hasImages ? `Є (${p.images.length})` : 'Немає (використовується дефолтна)'}`);
        if (hasImages) {
            prisma.product.update({
                where: { slug: p.slug },
                data: { images: [] }
            }).then(() => {
                console.log(`  ✓ Картинки видалено`);
            });
        }
        console.log('');
    });
}
main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
//# sourceMappingURL=verify-products.js.map