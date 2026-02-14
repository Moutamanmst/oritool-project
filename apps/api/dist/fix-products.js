"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)();
const prisma = new client_1.PrismaClient();
async function main() {
    const grains = await prisma.category.findUnique({ where: { slug: 'grains' } });
    const grocery = await prisma.category.findUnique({ where: { slug: 'grocery' } });
    const soybeans = await prisma.category.findUnique({ where: { slug: 'soybeans' } });
    const farming = await prisma.category.findUnique({ where: { slug: 'farming-products' } });
    if (!grains || !grocery || !soybeans || !farming) {
        console.error('Не знайдено категорії!');
        return;
    }
    const productsToDelete = [
        'lentils', 'hummus', 'peas', 'rice', 'beans', 'kidney-beans',
        'dry-milk', 'pasta-spaghetti', 'soy', 'urea',
        'nutella-chocolate', 'juices', 'energy-drink', 'beef-lamb'
    ];
    console.log('🗑️ Видаляю старі продукти...\n');
    for (const slug of productsToDelete) {
        try {
            await prisma.product.deleteMany({ where: { slug } });
            console.log(`  ✓ Видалено: ${slug}`);
        }
        catch (e) {
        }
    }
    console.log('\n✅ Додаю продукти в правильні категорії...\n');
    const grainsProducts = [
        { slug: 'lentils', name_uk: 'Сочевиця', name_en: 'Lentils', name_ru: 'Чечевица', name_ar: 'عدس' },
        { slug: 'peas', name_uk: 'Горох', name_en: 'Peas', name_ru: 'Горох', name_ar: 'بازلاء' },
        { slug: 'rice', name_uk: 'Рис', name_en: 'Rice', name_ru: 'Рис', name_ar: 'أرز' },
        { slug: 'beans', name_uk: 'Боби', name_en: 'Beans', name_ru: 'Бобы', name_ar: 'فاصوليا' },
        { slug: 'kidney-beans', name_uk: 'Фасоль', name_en: 'Kidney Beans', name_ru: 'Фасоль', name_ar: 'فاصوليا حمراء' },
    ];
    for (const p of grainsProducts) {
        await prisma.product.upsert({
            where: { slug: p.slug },
            update: {
                categoryId: grains.id,
                name_uk: p.name_uk,
                name_en: p.name_en,
                name_ru: p.name_ru,
                name_ar: p.name_ar,
            },
            create: {
                slug: p.slug,
                categoryId: grains.id,
                name_uk: p.name_uk,
                name_en: p.name_en,
                name_ru: p.name_ru,
                name_ar: p.name_ar,
                desc_uk: `${p.name_uk} високої якості`,
                desc_en: `High quality ${p.name_en}`,
                desc_ru: `${p.name_ru} высокого качества`,
                desc_ar: `${p.name_ar} عالي الجودة`,
            },
        });
        console.log(`  ✓ ${p.name_uk} -> Зернові`);
    }
    const groceryProducts = [
        { slug: 'hummus', name_uk: 'Хумус', name_en: 'Hummus', name_ru: 'Хумус', name_ar: 'حمص' },
        { slug: 'dry-milk', name_uk: 'Сухе молоко', name_en: 'Dry Milk', name_ru: 'Сухое молоко', name_ar: 'حليب مجفف' },
        { slug: 'pasta-spaghetti', name_uk: 'Макарони, Спагетті', name_en: 'Pasta & Spaghetti', name_ru: 'Макароны, Спагетти', name_ar: 'معكرونة وسباغيتي' },
        { slug: 'urea', name_uk: 'Urea', name_en: 'Urea', name_ru: 'Мочевина', name_ar: 'اليوريا' },
        { slug: 'nutella-chocolate', name_uk: 'Nutella & шоколад', name_en: 'Nutella & Chocolate', name_ru: 'Nutella & шоколад', name_ar: 'نوتيلا والشوكولاتة' },
        { slug: 'juices', name_uk: 'Соки', name_en: 'Juices', name_ru: 'Соки', name_ar: 'عصائر' },
        { slug: 'energy-drink', name_uk: 'Енергетичний напій', name_en: 'Energy Drink', name_ru: 'Энергетический напиток', name_ar: 'مشروب طاقة' },
    ];
    for (const p of groceryProducts) {
        await prisma.product.upsert({
            where: { slug: p.slug },
            update: {
                categoryId: grocery.id,
                name_uk: p.name_uk,
                name_en: p.name_en,
                name_ru: p.name_ru,
                name_ar: p.name_ar,
            },
            create: {
                slug: p.slug,
                categoryId: grocery.id,
                name_uk: p.name_uk,
                name_en: p.name_en,
                name_ru: p.name_ru,
                name_ar: p.name_ar,
                desc_uk: `${p.name_uk} високої якості`,
                desc_en: `High quality ${p.name_en}`,
                desc_ru: `${p.name_ru} высокого качества`,
                desc_ar: `${p.name_ar} عالي الجودة`,
            },
        });
        console.log(`  ✓ ${p.name_uk} -> Бакалія`);
    }
    await prisma.product.upsert({
        where: { slug: 'soy' },
        update: {
            categoryId: soybeans.id,
            name_uk: 'Соя',
            name_en: 'Soy',
            name_ru: 'Соя',
            name_ar: 'صويا',
        },
        create: {
            slug: 'soy',
            categoryId: soybeans.id,
            name_uk: 'Соя',
            name_en: 'Soy',
            name_ru: 'Соя',
            name_ar: 'صويا',
            desc_uk: 'Соя високої якості',
            desc_en: 'High quality Soy',
            desc_ru: 'Соя высокого качества',
            desc_ar: 'صويا عالي الجودة',
        },
    });
    console.log(`  ✓ Соя -> Соєві боби`);
    await prisma.product.upsert({
        where: { slug: 'beef-lamb' },
        update: {
            categoryId: farming.id,
            name_uk: 'Яловичина & баранина',
            name_en: 'Beef & Lamb',
            name_ru: 'Говядина & баранина',
            name_ar: 'لحم البقر والضأن',
        },
        create: {
            slug: 'beef-lamb',
            categoryId: farming.id,
            name_uk: 'Яловичина & баранина',
            name_en: 'Beef & Lamb',
            name_ru: 'Говядина & баранина',
            name_ar: 'لحم البقر والضأن',
            desc_uk: 'Яловичина & баранина високої якості',
            desc_en: 'High quality Beef & Lamb',
            desc_ru: 'Говядина & баранина высокого качества',
            desc_ar: 'لحم البقر والضأن عالي الجودة',
        },
    });
    console.log(`  ✓ Яловичина & баранина -> Фермерська продукція`);
    console.log('\n✅ Всі продукти додано правильно!');
}
main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
//# sourceMappingURL=fix-products.js.map