
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    const category = await prisma.category.findFirst({
        where: { slug: { in: ['flour-groats', 'flour-and-groats'] } }
    });

    if (!category) {
        console.error('Category Flour & Groats not found');
        return;
    }

    // Common description for all products in this category
    const desc_uk = `Види:
• Пшеничне борошно
• Кукурудзяне
• Гречка, овес

Форми експорту:
• Мішки
• Споживча упаковка

Основні ринки:
ЄС, Африка, Близький Схід

Особливості:
• Вища додана вартість
• Важливі бренд та упаковка`;

    const desc_en = `Types:
• Wheat flour
• Corn flour
• Buckwheat, oats

Export Forms:
• Bags
• Consumer packaging

Main Markets:
EU, Africa, Middle East

Features:
• Higher added value
• Brand and packaging are important`;

    const desc_ru = `Виды:
• Пшеничная мука
• Кукурузная
• Гречка, овес

Формы экспорта:
• Мешки
• Потребительская упаковка

Основные рынки:
ЕС, Африка, Ближний Восток

Особенности:
• Более высокая добавленная стоимость
• Важны бренд и упаковка`;

    const desc_ar = `الأنواع:
• دقيق القمح
• دقيق الذرة
• الحنطة السوداء، الشوفان

أشكال التصدير:
• أكياس
• عبوات للمستهلك

الأسواق الرئيسية:
الاتحاد الأوروبي، أفريقيا، الشرق الأوسط

الميزات:
• قيمة مضافة أعلى
• العلامة التجارية والتعبئة مهمة`;

    // Update ALL products in this category
    await prisma.product.updateMany({
        where: { categoryId: category.id },
        data: {
            desc_en,
            desc_uk,
            desc_ru,
            desc_ar
        }
    });

    console.log(`Updated descriptions for products in ${category.name_en}`);
}

main()
    .catch(e => console.error(e))
    .finally(async () => {
        await prisma.$disconnect();
    });
