import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const CATEGORIES_DATA = [
    // Головні категорії
    {
        slug: 'grains',
        nameMatch: ['зернові', 'grains'],
        desc_uk: `Головна категорія зернових культур`,
        desc_en: `Main category for grain crops`,
        desc_ru: `Главная категория зерновых культур`,
        desc_ar: `الفئة الرئيسية للمحاصيل الحبوبية`
    },
    {
        slug: 'grocery',
        nameMatch: ['бакалія', 'grocery'],
        desc_uk: `Головна категорія бакалійних товарів`,
        desc_en: `Main category for grocery products`,
        desc_ru: `Главная категория бакалейных товаров`,
        desc_ar: `الفئة الرئيسية للمنتجات البقالية`
    },
    {
        slug: 'oil',
        nameMatch: ['олія', 'oil'],
        desc_uk: `Головна категорія рослинних олій`,
        desc_en: `Main category for vegetable oils`,
        desc_ru: `Главная категория растительных масел`,
        desc_ar: `الفئة الرئيسية للزيوت النباتية`
    },
    {
        slug: 'farming-products',
        nameMatch: ['фермерська продукція', 'farming'],
        desc_uk: `Головна категорія фермерської продукції`,
        desc_en: `Main category for farming products`,
        desc_ru: `Главная категория фермерской продукции`,
        desc_ar: `الفئة الرئيسية للمنتجات الزراعية`
    },
    // Підкатегорії - Зернові
    {
        slug: 'wheat',
        nameMatch: ['пшениця', 'wheat'],
        desc_uk: `Види:
• Продовольча (м'яка, тверда)
• Фуражна

Форми експорту:
• Насипом (bulk)
• У мішках / біг-бегах

Основні ринки:
ЄС, Єгипет, Туреччина, Близький Схід, Африка

Особливості:
• Потрібні сертифікати якості та фітосанітарні документи
• Ціна залежить від вмісту протеїну та клейковини`,
        desc_en: `Types:
• Food grade (soft, hard)
• Fodder

Export forms:
• Bulk
• In bags / big-bags

Main markets:
EU, Egypt, Turkey, Middle East, Africa

Features:
• Quality certificates and phytosanitary documents required
• Price depends on protein and gluten content`,
        desc_ru: `Виды:
• Продовольственная (мягкая, твердая)
• Фуражная

Формы экспорта:
• Насыпью (bulk)
• В мешках / биг-бегах

Основные рынки:
ЕС, Египет, Турция, Ближний Восток, Африка

Особенности:
• Требуются сертификаты качества и фитосанитарные документы
• Цена зависит от содержания протеина и клейковины`,
        desc_ar: `الأنواع:
• غذائي (ناعم، صلب)
• علفي

أشكال التصدير:
• سائب
• في أكياس / أكياس كبيرة

الأسواق الرئيسية:
الاتحاد الأوروبي، مصر، تركيا، الشرق الأوسط، أفريقيا

الميزات:
• شهادات الجودة والمستندات الصحية النباتية مطلوبة
• السعر يعتمد على محتوى البروتين والغلوتين`
    },
    {
        slug: 'corn',
        nameMatch: ['кукурудза', 'corn'],
        desc_uk: `Призначення:
• Корми для тварин
• Переробка (крохмаль, спирт, біоетанол)

Форми експорту:
• Насипом
• У контейнерах

Основні ринки:
ЄС, Китай, Іспанія, Італія, Єгипет

Особливості:
• Високий попит протягом усього року
• Важлива вологість зерна`,
        desc_en: `Purpose:
• Animal feed
• Processing (starch, alcohol, bioethanol)

Export forms:
• Bulk
• In containers

Main markets:
EU, China, Spain, Italy, Egypt

Features:
• High demand throughout the year
• Grain moisture is important`,
        desc_ru: `Назначение:
• Корма для животных
• Переработка (крахмал, спирт, биоэтанол)

Формы экспорта:
• Насыпью
• В контейнерах

Основные рынки:
ЕС, Китай, Испания, Италия, Египет

Особенности:
• Высокий спрос в течение всего года
• Важна влажность зерна`,
        desc_ar: `الغرض:
• علف للحيوانات
• المعالجة (النشا، الكحول، الإيثانول الحيوي)

أشكال التصدير:
• سائب
• في حاويات

الأسواق الرئيسية:
الاتحاد الأوروبي، الصين، إسبانيا، إيطاليا، مصر

الميزات:
• طلب مرتفع على مدار السنة
• رطوبة الحبوب مهمة`
    },
    {
        slug: 'barley',
        nameMatch: ['ячмінь', 'barley'],
        desc_uk: `Призначення:
• Кормовий
• Пивоварний

Форми експорту:
• Насипом

Основні ринки:
Саудівська Аравія, Китай, Туреччина

Особливості:
• Пивоварний ячмінь дорожчий
• Суворі вимоги до якості`,
        desc_en: `Purpose:
• Feed
• Brewing

Export forms:
• Bulk

Main markets:
Saudi Arabia, China, Turkey

Features:
• Brewing barley is more expensive
• Strict quality requirements`,
        desc_ru: `Назначение:
• Кормовой
• Пивоваренный

Формы экспорта:
• Насыпью

Основные рынки:
Саудовская Аравия, Китай, Турция

Особенности:
• Пивоваренный ячмень дороже
• Строгие требования к качеству`,
        desc_ar: `الغرض:
• علف
• تخمير

أشكال التصدير:
• سائب

الأسواق الرئيسية:
المملكة العربية السعودية، الصين، تركيا

الميزات:
• الشعير للتخمير أغلى
• متطلبات جودة صارمة`
    },
    {
        slug: 'soybeans',
        nameMatch: ['соєві боби', 'soybeans'],
        desc_uk: `Види продукції:
• Соєві боби
• Соєвий шрот
• Соєва олія

Основні ринки:
ЄС, Туреччина, Азія

Особливості:
• Затребувана не-ГМО соя
• Добре підходить для глибокої переробки`,
        desc_en: `Product types:
• Soybeans
• Soybean meal
• Soybean oil

Main markets:
EU, Turkey, Asia

Features:
• Non-GMO soybeans in demand
• Good for deep processing`,
        desc_ru: `Виды продукции:
• Соевые бобы
• Соевый шрот
• Соевое масло

Основные рынки:
ЕС, Турция, Азия

Особенности:
• Востребована не-ГМО соя
• Хорошо подходит для глубокой переработки`,
        desc_ar: `أنواع المنتجات:
• فول الصويا
• دقيق فول الصويا
• زيت فول الصويا

الأسواق الرئيسية:
الاتحاد الأوروبي، تركيا، آسيا

الميزات:
• فول الصويا غير المعدل وراثيًا مطلوب
• مناسب للمعالجة العميقة`
    },
    // Підкатегорії - Бакалія
    {
        slug: 'flour',
        nameMatch: ['борошно', 'flour'],
        desc_uk: `Види:
• Пшеничне борошно
• Кукурудзяне борошно

Форми експорту:
• Мішки
• Споживча упаковка

Основні ринки:
ЄС, Африка, Близький Схід

Особливості:
• Вища додана вартість
• Важливі бренд та упаковка`,
        desc_en: `Types:
• Wheat flour
• Corn flour

Export forms:
• Bags
• Consumer packaging

Main markets:
EU, Africa, Middle East

Features:
• Higher added value
• Brand and packaging are important`,
        desc_ru: `Виды:
• Пшеничная мука
• Кукурузная мука

Формы экспорта:
• Мешки
• Потребительская упаковка

Основные рынки:
ЕС, Африка, Ближний Восток

Особенности:
• Более высокая добавленная стоимость
• Важны бренд и упаковка`,
        desc_ar: `الأنواع:
• دقيق القمح
• دقيق الذرة

أشكال التصدير:
• أكياس
• تغليف المستهلك

الأسواق الرئيسية:
الاتحاد الأوروبي، أفريقيا، الشرق الأوسط

الميزات:
• قيمة مضافة أعلى
• العلامة التجارية والتغليف مهمان`
    },
    {
        slug: 'groats',
        nameMatch: ['крупи', 'groats'],
        desc_uk: `Види:
• Гречка
• Овес
• Інші крупи

Форми експорту:
• Мішки
• Споживча упаковка

Основні ринки:
ЄС, Африка, Близький Схід

Особливості:
• Вища додана вартість
• Важливі бренд та упаковка`,
        desc_en: `Types:
• Buckwheat
• Oats
• Other groats

Export forms:
• Bags
• Consumer packaging

Main markets:
EU, Africa, Middle East

Features:
• Higher added value
• Brand and packaging are important`,
        desc_ru: `Виды:
• Гречка
• Овес
• Другие крупы

Формы экспорта:
• Мешки
• Потребительская упаковка

Основные рынки:
ЕС, Африка, Ближний Восток

Особенности:
• Более высокая добавленная стоимость
• Важны бренд и упаковка`,
        desc_ar: `الأنواع:
• الحنطة السوداء
• الشوفان
• حبوب أخرى

أشكال التصدير:
• أكياس
• تغليف المستهلك

الأسواق الرئيسية:
الاتحاد الأوروبي، أفريقيا، الشرق الأوسط

الميزات:
• قيمة مضافة أعلى
• العلامة التجارية والتغليف مهمان`
    },
    {
        slug: 'sugar',
        nameMatch: ['цукор', 'sugar'],
        desc_uk: `Форма експорту:
• Білий кристалічний
• У мішках

Основні ринки:
ЄС, Близький Схід

Особливості:
• Залежить від квот
• Потрібні сертифікати походження`,
        desc_en: `Export form:
• White crystalline
• In bags

Main markets:
EU, Middle East

Features:
• Depends on quotas
• Certificates of origin required`,
        desc_ru: `Форма экспорта:
• Белый кристаллический
• В мешках

Основные рынки:
ЕС, Ближний Восток

Особенности:
• Зависит от квот
• Требуются сертификаты происхождения`,
        desc_ar: `شكل التصدير:
• بلوري أبيض
• في أكياس

الأسواق الرئيسية:
الاتحاد الأوروبي، الشرق الأوسط

الميزات:
• يعتمد على الحصص
• شهادات المنشأ مطلوبة`
    },
    // Підкатегорії - Олія
    {
        slug: 'sunflower-oil',
        nameMatch: ['соняшникова олія', 'sunflower'],
        desc_uk: `Види:
• Рафінована
• Нерафінована

Форми експорту:
• Наливом (танкери)
• Пляшки, каністри

Основні ринки:
Індія, Китай, ЄС, Близький Схід

Особливості:
• Україна — світовий лідер
• Висока маржинальність`,
        desc_en: `Types:
• Refined
• Unrefined

Export forms:
• Tankers
• Bottles, canisters

Main markets:
India, China, EU, Middle East

Features:
• Ukraine is a world leader
• High profitability`,
        desc_ru: `Виды:
• Рафинированное
• Нерафинированное

Формы экспорта:
• Наливом (танкеры)
• Бутылки, канистры

Основные рынки:
Индия, Китай, ЕС, Ближний Восток

Особенности:
• Украина — мировой лидер
• Высокая маржинальность`,
        desc_ar: `الأنواع:
• مكرر
• غير مكرر

أشكال التصدير:
• ناقلات
• زجاجات، علب

الأسواق الرئيسية:
الهند، الصين، الاتحاد الأوروبي، الشرق الأوسط

الميزات:
• أوكرانيا رائدة عالمية
• ربحية عالية`
    },
    {
        slug: 'rapeseed-oil',
        nameMatch: ['ріпакова олія', 'rapeseed'],
        desc_uk: `Призначення:
• Харчова промисловість
• Біодизель

Форми експорту:
• Наливом
• Каністри

Основні ринки:
ЄС (Німеччина, Франція, Польща)

Особливості:
• Стабільний попит
• Часто експортується для енергетики`,
        desc_en: `Purpose:
• Food industry
• Biodiesel

Export forms:
• Tankers
• Canisters

Main markets:
EU (Germany, France, Poland)

Features:
• Stable demand
• Often exported for energy`,
        desc_ru: `Назначение:
• Пищевая промышленность
• Биодизель

Формы экспорта:
• Наливом
• Канистры

Основные рынки:
ЕС (Германия, Франция, Польша)

Особенности:
• Стабильный спрос
• Часто экспортируется для энергетики`,
        desc_ar: `الغرض:
• الصناعة الغذائية
• وقود الديزل الحيوي

أشكال التصدير:
• ناقلات
• علب

الأسواق الرئيسية:
الاتحاد الأوروبي (ألمانيا، فرنسا، بولندا)

الميزات:
• طلب مستقر
• غالبًا ما يتم تصديره للطاقة`
    },
    // Підкатегорії - Фермерська продукція
    {
        slug: 'honey',
        nameMatch: ['мед', 'honey'],
        desc_uk: `Види:
• Соняшниковий
• Акацієвий
• Різнотрав'я

Форми експорту:
• Бочки
• Фасований

Основні ринки:
ЄС, Німеччина, США

Особливості:
• Україна входить у топ світових експортерів
• Важливий аналіз на антибіотики`,
        desc_en: `Types:
• Sunflower
• Acacia
• Polyfloral

Export forms:
• Barrels
• Packaged

Main markets:
EU, Germany, USA

Features:
• Ukraine is among the top world exporters
• Antibiotic analysis is important`,
        desc_ru: `Виды:
• Подсолнечный
• Акациевый
• Разнотравье

Формы экспорта:
• Бочки
• Фасованный

Основные рынки:
ЕС, Германия, США

Особенности:
• Украина входит в топ мировых экспортеров
• Важен анализ на антибиотики`,
        desc_ar: `الأنواع:
• عباد الشمس
• أكاسيا
• متعدد الأزهار

أشكال التصدير:
• براميل
• معبأ

الأسواق الرئيسية:
الاتحاد الأوروبي، ألمانيا، الولايات المتحدة

الميزات:
• أوكرانيا من بين أكبر المصدرين في العالم
• تحليل المضادات الحيوية مهم`
    },
    {
        slug: 'poultry',
        nameMatch: ['м\'ясо птиці', 'poultry'],
        desc_uk: `Види:
• Охолоджене
• Заморожене

Основні ринки:
ЄС, Саудівська Аравія, ОАЕ

Особливості:
• Суворі ветеринарні вимоги
• Високий експортний потенціал`,
        desc_en: `Types:
• Chilled
• Frozen

Main markets:
EU, Saudi Arabia, UAE

Features:
• Strict veterinary requirements
• High export potential`,
        desc_ru: `Виды:
• Охлажденное
• Замороженное

Основные рынки:
ЕС, Саудовская Аравия, ОАЭ

Особенности:
• Строгие ветеринарные требования
• Высокий экспортный потенциал`,
        desc_ar: `الأنواع:
• مبرد
• مجمد

الأسواق الرئيسية:
الاتحاد الأوروبي، المملكة العربية السعودية، الإمارات العربية المتحدة

الميزات:
• متطلبات بيطرية صارمة
• إمكانات تصدير عالية`
    },
    {
        slug: 'eggs',
        nameMatch: ['яйця', 'eggs'],
        desc_uk: `Форми:
• Столові яйця
• Яєчний порошок

Основні ринки:
ЄС, Близький Схід

Особливості:
• Свіжі яйця — складна логістика
• Порошок експортувати простіше`,
        desc_en: `Forms:
• Table eggs
• Egg powder

Main markets:
EU, Middle East

Features:
• Fresh eggs - complex logistics
• Powder is easier to export`,
        desc_ru: `Формы:
• Столовые яйца
• Яичный порошок

Основные рынки:
ЕС, Ближний Восток

Особенности:
• Свежие яйца — сложная логистика
• Порошок экспортировать проще`,
        desc_ar: `الأشكال:
• بيض المائدة
• مسحوق البيض

الأسواق الرئيسية:
الاتحاد الأوروبي، الشرق الأوسط

الميزات:
• البيض الطازج - لوجستيات معقدة
• المسحوق أسهل في التصدير`
    }
];

async function main() {
    console.log('Starting category description updates...\n');

    for (const categoryData of CATEGORIES_DATA) {
        const searchTerms = categoryData.nameMatch.map(term => term.toLowerCase());
        
        // Find categories that match by slug or name
        const categories = await prisma.category.findMany({
            where: {
                OR: [
                    { slug: { contains: categoryData.slug, mode: 'insensitive' as const } },
                    ...searchTerms.map(term => ({ name_uk: { contains: term, mode: 'insensitive' as const } })),
                    ...searchTerms.map(term => ({ name_en: { contains: term, mode: 'insensitive' as const } }))
                ]
            }
        });

        if (categories.length === 0) {
            console.log(`❌ No categories found for: ${categoryData.slug} / ${categoryData.nameMatch.join(', ')}`);
            continue;
        }

        for (const category of categories) {
            console.log(`✅ Updating: ${category.name_uk} (${category.slug})`);
            
            await prisma.category.update({
                where: { id: category.id },
                data: {
                    desc_uk: categoryData.desc_uk,
                    desc_en: categoryData.desc_en,
                    desc_ru: categoryData.desc_ru,
                    desc_ar: categoryData.desc_ar,
                }
            });
        }
    }

    console.log('\n✅ Category descriptions updated successfully!');
}

main()
    .catch((e) => {
        console.error('Error:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });



