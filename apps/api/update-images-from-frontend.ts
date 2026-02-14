import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

// Використовуємо зображення з frontend/lib/images.ts
const CATEGORY_IMAGES: Record<string, string> = {
    'wheat': 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=800',
    'corn': 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&q=80&w=800',
    'barley': 'https://images.unsplash.com/photo-1595855739886-f495d43e5365?auto=format&fit=crop&q=80&w=800',
    'sunflower-oil': 'https://images.unsplash.com/photo-1620863073740-4bd0139b4b0e?auto=format&fit=crop&q=80&w=800',
    'rapeseed-oil': 'https://images.unsplash.com/photo-1558137623-ce933996c730?auto=format&fit=crop&q=80&w=800',
    'soybeans': 'https://images.unsplash.com/photo-1627916607164-7b95029a544a?auto=format&fit=crop&q=80&w=800',
    'sugar': 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?auto=format&fit=crop&q=80&w=800',
    'flour': 'https://images.unsplash.com/photo-1586558452329-a1b635489439?auto=format&fit=crop&q=80&w=800',
    'groats': 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800',
    'poultry': 'https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?auto=format&fit=crop&q=80&w=800',
    'eggs': 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&q=80&w=800',
    'honey': 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=800',
    // Головні категорії
    'grains': 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=1200',
    'grocery': 'https://images.unsplash.com/photo-1627485937980-221c88ac04f9?auto=format&fit=crop&q=80&w=1200',
    'oil': 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=1200',
    'farming-products': 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&q=80&w=1200',
};

// Зображення для товарів - використовуємо ті ж самі, що й категорії
const PRODUCT_IMAGES: Record<string, string[]> = {
    'wheat': ['https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=800'],
    'corn': ['https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&q=80&w=800'],
    'barley': ['https://images.unsplash.com/photo-1595855739886-f495d43e5365?auto=format&fit=crop&q=80&w=800'],
    'sunflower-oil': ['https://images.unsplash.com/photo-1620863073740-4bd0139b4b0e?auto=format&fit=crop&q=80&w=800'],
    'rapeseed-oil': ['https://images.unsplash.com/photo-1558137623-ce933996c730?auto=format&fit=crop&q=80&w=800'],
    'soybeans': ['https://images.unsplash.com/photo-1627916607164-7b95029a544a?auto=format&fit=crop&q=80&w=800'],
    'sugar': ['https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?auto=format&fit=crop&q=80&w=800'],
    'wheat-flour': ['https://images.unsplash.com/photo-1586558452329-a1b635489439?auto=format&fit=crop&q=80&w=800'],
    'corn-flour': ['https://images.unsplash.com/photo-1586558452329-a1b635489439?auto=format&fit=crop&q=80&w=800'],
    'buckwheat': ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'],
    'oats': ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800'],
    'poultry-meat': ['https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1?auto=format&fit=crop&q=80&w=800'],
    'eggs': ['https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&q=80&w=800'],
    'honey': ['https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=800'],
};

async function main() {
    console.log('🖼️ Оновлення зображень згідно з frontend/lib/images.ts...\n');

    // Оновлюємо зображення категорій
    console.log('📁 Оновлення зображень категорій...');
    let categoriesUpdated = 0;
    for (const [slug, imageUrl] of Object.entries(CATEGORY_IMAGES)) {
        try {
            const result = await prisma.category.updateMany({
                where: { slug },
                data: { image: imageUrl },
            });
            if (result.count > 0) {
                categoriesUpdated++;
                console.log(`✅ Оновлено категорію: ${slug}`);
            } else {
                console.log(`⚠️ Категорія "${slug}" не знайдена`);
            }
        } catch (error: any) {
            console.error(`❌ Помилка оновлення категорії "${slug}":`, error.message);
        }
    }

    console.log(`\n✅ Оновлено ${categoriesUpdated} категорій\n`);

    // Оновлюємо зображення товарів
    console.log('📦 Оновлення зображень товарів...');
    let productsUpdated = 0;
    for (const [slug, images] of Object.entries(PRODUCT_IMAGES)) {
        try {
            const result = await prisma.product.updateMany({
                where: { slug },
                data: { images },
            });
            if (result.count > 0) {
                productsUpdated++;
                console.log(`✅ Оновлено товар: ${slug}`);
            } else {
                console.log(`⚠️ Товар "${slug}" не знайдений`);
            }
        } catch (error: any) {
            console.error(`❌ Помилка оновлення товару "${slug}":`, error.message);
        }
    }

    console.log(`\n✅ Оновлено ${productsUpdated} товарів\n`);

    // Показуємо підсумок
    const categoriesWithImages = await prisma.category.count({
        where: { image: { not: null } },
    });
    const productsWithImages = await prisma.product.count({
        where: { images: { isEmpty: false } },
    });

    console.log(`📊 Підсумок:`);
    console.log(`   Категорій з зображеннями: ${categoriesWithImages}`);
    console.log(`   Товарів з зображеннями: ${productsWithImages}`);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

