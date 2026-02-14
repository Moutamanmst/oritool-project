"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
const prisma = new client_1.PrismaClient();
async function main() {
    const slugs = ['lentils', 'hummus', 'peas', 'rice', 'beans', 'kidney-beans', 'dry-milk', 'pasta-spaghetti', 'soy', 'urea', 'nutella-chocolate', 'juices', 'energy-drink', 'beef-lamb'];
    console.log('🗑️ Видаляю картинки з продуктів...\n');
    for (const slug of slugs) {
        try {
            await prisma.product.updateMany({
                where: { slug },
                data: { images: [] }
            });
            console.log(`  ✓ ${slug} - картинки видалено`);
        }
        catch (e) {
            console.log(`  ⚠ ${slug} - помилка: ${e}`);
        }
    }
    console.log('\n✅ Всі картинки видалено! Продукти використовують дефолтні картинки з категорій.');
}
main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
//# sourceMappingURL=remove-images.js.map