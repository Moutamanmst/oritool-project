import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    console.log('🔄 Відновлення категорій та товарів...\n');

    // Спочатку створюємо категорії
    console.log('📁 Створення категорій...\n');

    // Головні категорії
    const grainsCat = await prisma.category.upsert({
        where: { slug: 'grains' },
        update: {},
        create: {
            slug: 'grains',
            name_en: 'Grains',
            name_uk: 'Зернові',
            name_ru: 'Зерновые',
            name_ar: 'حبوب',
            desc_en: 'Main category for grain crops',
            desc_uk: 'Головна категорія зернових культур',
            desc_ru: 'Главная категория зерновых культур',
            desc_ar: 'الفئة الرئيسية للمحاصيل الحبوبية',
            sortOrder: 1,
            parentId: null,
        },
    });

    const groceryCat = await prisma.category.upsert({
        where: { slug: 'grocery' },
        update: {},
        create: {
            slug: 'grocery',
            name_en: 'Grocery',
            name_uk: 'Бакалія',
            name_ru: 'Бакалейные товары',
            name_ar: 'بقالة',
            desc_en: 'Main category for grocery products',
            desc_uk: 'Головна категорія бакалійних товарів',
            desc_ru: 'Главная категория бакалейных товаров',
            desc_ar: 'الفئة الرئيسية للمنتجات البقالية',
            sortOrder: 2,
            parentId: null,
        },
    });

    const oilCat = await prisma.category.upsert({
        where: { slug: 'oil' },
        update: {},
        create: {
            slug: 'oil',
            name_en: 'Oil',
            name_uk: 'Олія',
            name_ru: 'Масло',
            name_ar: 'زيت',
            desc_en: 'Main category for vegetable oils',
            desc_uk: 'Головна категорія рослинних олій',
            desc_ru: 'Главная категория растительных масел',
            desc_ar: 'الفئة الرئيسية للزيوت النباتية',
            sortOrder: 3,
            parentId: null,
        },
    });

    const farmingCat = await prisma.category.upsert({
        where: { slug: 'farming-products' },
        update: {},
        create: {
            slug: 'farming-products',
            name_en: 'Farming Products',
            name_uk: 'Фермерська продукція',
            name_ru: 'Фермерская продукция',
            name_ar: 'منتجات المزرعة',
            desc_en: 'Main category for farming products',
            desc_uk: 'Головна категорія фермерської продукції',
            desc_ru: 'Главная категория фермерской продукции',
            desc_ar: 'الفئة الرئيسية للمنتجات الزراعية',
            sortOrder: 4,
            parentId: null,
        },
    });

    // Підкатегорії - Зернові
    const wheatSubCat = await prisma.category.upsert({
        where: { slug: 'wheat' },
        update: {},
        create: {
            slug: 'wheat',
            name_en: 'Wheat',
            name_uk: 'Пшениця',
            name_ru: 'Пшеница',
            name_ar: 'قمح',
            sortOrder: 1,
            parentId: grainsCat.id,
        },
    });

    const cornSubCat = await prisma.category.upsert({
        where: { slug: 'corn' },
        update: {},
        create: {
            slug: 'corn',
            name_en: 'Corn',
            name_uk: 'Кукурудза',
            name_ru: 'Кукуруза',
            name_ar: 'ذرة',
            sortOrder: 2,
            parentId: grainsCat.id,
        },
    });

    const barleySubCat = await prisma.category.upsert({
        where: { slug: 'barley' },
        update: {},
        create: {
            slug: 'barley',
            name_en: 'Barley',
            name_uk: 'Ячмінь',
            name_ru: 'Ячмень',
            name_ar: 'شعير',
            sortOrder: 3,
            parentId: grainsCat.id,
        },
    });

    const soybeansSubCat = await prisma.category.upsert({
        where: { slug: 'soybeans' },
        update: {},
        create: {
            slug: 'soybeans',
            name_en: 'Soybeans and Processed Products',
            name_uk: 'Соєві боби та продукти переробки',
            name_ru: 'Соевые бобы и продукты переработки',
            name_ar: 'فول الصويا ومنتجات معالجة',
            sortOrder: 4,
            parentId: grainsCat.id,
        },
    });

    // Підкатегорії - Бакалія
    const flourSubCat = await prisma.category.upsert({
        where: { slug: 'flour' },
        update: {},
        create: {
            slug: 'flour',
            name_en: 'Flour',
            name_uk: 'Борошно',
            name_ru: 'Мука',
            name_ar: 'دقيق',
            sortOrder: 1,
            parentId: groceryCat.id,
        },
    });

    const groatsSubCat = await prisma.category.upsert({
        where: { slug: 'groats' },
        update: {},
        create: {
            slug: 'groats',
            name_en: 'Groats',
            name_uk: 'Крупи',
            name_ru: 'Крупы',
            name_ar: 'حبوب',
            sortOrder: 2,
            parentId: groceryCat.id,
        },
    });

    const sugarSubCat = await prisma.category.upsert({
        where: { slug: 'sugar' },
        update: {},
        create: {
            slug: 'sugar',
            name_en: 'Sugar',
            name_uk: 'Цукор',
            name_ru: 'Сахар',
            name_ar: 'سكر',
            sortOrder: 3,
            parentId: groceryCat.id,
        },
    });

    // Підкатегорії - Олія
    const sunflowerOilSubCat = await prisma.category.upsert({
        where: { slug: 'sunflower-oil' },
        update: {},
        create: {
            slug: 'sunflower-oil',
            name_en: 'Sunflower Oil',
            name_uk: 'Соняшникова олія',
            name_ru: 'Подсолнечное масло',
            name_ar: 'زيت عباد الشمس',
            sortOrder: 1,
            parentId: oilCat.id,
        },
    });

    const rapeseedOilSubCat = await prisma.category.upsert({
        where: { slug: 'rapeseed-oil' },
        update: {},
        create: {
            slug: 'rapeseed-oil',
            name_en: 'Rapeseed Oil',
            name_uk: 'Ріпакова олія',
            name_ru: 'Рапсовое масло',
            name_ar: 'زيت اللفت',
            sortOrder: 2,
            parentId: oilCat.id,
        },
    });

    // Підкатегорії - Фермерська продукція
    const poultrySubCat = await prisma.category.upsert({
        where: { slug: 'poultry' },
        update: {},
        create: {
            slug: 'poultry',
            name_en: 'Poultry Meat',
            name_uk: 'М\'ясо птиці',
            name_ru: 'Мясо птицы',
            name_ar: 'لحوم الدواجن',
            sortOrder: 1,
            parentId: farmingCat.id,
        },
    });

    const eggsSubCat = await prisma.category.upsert({
        where: { slug: 'eggs' },
        update: {},
        create: {
            slug: 'eggs',
            name_en: 'Eggs',
            name_uk: 'Яйця',
            name_ru: 'Яйца',
            name_ar: 'بيض',
            sortOrder: 2,
            parentId: farmingCat.id,
        },
    });

    const honeySubCat = await prisma.category.upsert({
        where: { slug: 'honey' },
        update: {},
        create: {
            slug: 'honey',
            name_en: 'Honey',
            name_uk: 'Мед',
            name_ru: 'Мёд',
            name_ar: 'عسل',
            sortOrder: 3,
            parentId: farmingCat.id,
        },
    });

    console.log('✅ Категорії створені!\n');

    // Тепер створюємо товари
    console.log('📦 Створення товарів...\n');

    const products = [
        {
            slug: 'wheat',
            categoryId: wheatSubCat.id,
            name_uk: 'Пшениця',
            name_en: 'Wheat',
            name_ru: 'Пшеница',
            name_ar: 'قمح',
            desc_uk: `Види:\n• Продовольча (м'яка, тверда)\n• Фуражна\n\nФорми експорту:\n• Насипом (bulk)\n• У мішках / біг-бегах\n\nОсновні ринки:\nЄС, Єгипет, Туреччина, Близький Схід, Африка\n\nОсобливості:\n• Потрібні сертифікати якості та фітосанітарні документи\n• Ціна залежить від вмісту протеїну та клейковини`,
            desc_en: `Types:\n• Food grade (soft, hard)\n• Fodder\n\nExport forms:\n• Bulk\n• In bags / big-bags\n\nMain markets:\nEU, Egypt, Turkey, Middle East, Africa\n\nFeatures:\n• Quality certificates and phytosanitary documents required\n• Price depends on protein and gluten content`,
            desc_ru: `Виды:\n• Продовольственная (мягкая, твердая)\n• Фуражная\n\nФормы экспорта:\n• Насыпью (bulk)\n• В мешках / биг-бегах\n\nОсновные рынки:\nЕС, Египет, Турция, Ближний Восток, Африка\n\nОсобенности:\n• Требуются сертификаты качества и фитосанитарные документы\n• Цена зависит от содержания протеина и клейковины`,
            desc_ar: `الأنواع:\n• غذائي (ناعم، صلب)\n• علفي\n\nأشكال التصدير:\n• سائب\n• في أكياس / أكياس كبيرة\n\nالأسواق الرئيسية:\nالاتحاد الأوروبي، مصر، تركيا، الشرق الأوسط، أفريقيا\n\nالميزات:\n• شهادات الجودة والمستندات الصحية النباتية مطلوبة\n• السعر يعتمد على محتوى البروتين والغلوتين`,
            origin_en: 'Ukraine',
            origin_uk: 'Україна',
            origin_ru: 'Украина',
            origin_ar: 'أوكرانيا',
        },
        {
            slug: 'corn',
            categoryId: cornSubCat.id,
            name_uk: 'Кукурудза',
            name_en: 'Corn',
            name_ru: 'Кукуруза',
            name_ar: 'ذرة',
            desc_uk: `Призначення:\n• Корми для тварин\n• Переробка (крохмаль, спирт, біоетанол)\n\nФорми експорту:\n• Насипом\n• У контейнерах\n\nОсновні ринки:\nЄС, Китай, Іспанія, Італія, Єгипет\n\nОсобливості:\n• Високий попит протягом усього року\n• Важлива вологість зерна`,
            desc_en: `Purpose:\n• Animal feed\n• Processing (starch, alcohol, bioethanol)\n\nExport forms:\n• Bulk\n• In containers\n\nMain markets:\nEU, China, Spain, Italy, Egypt\n\nFeatures:\n• High demand throughout the year\n• Important grain moisture`,
            desc_ru: `Назначение:\n• Корма для животных\n• Переработка (крахмал, спирт, биоэтанол)\n\nФормы экспорта:\n• Насыпью\n• В контейнерах\n\nОсновные рынки:\nЕС, Китай, Испания, Италия, Египет\n\nОсобенности:\n• Высокий спрос в течение всего года\n• Важна влажность зерна`,
            desc_ar: `الغرض:\n• أعلاف الحيوانات\n• المعالجة (النشا، الكحول، الإيثانول الحيوي)\n\nأشكال التصدير:\n• سائب\n• في حاويات\n\nالأسواق الرئيسية:\nالاتحاد الأوروبي، الصين، إسبانيا، إيطاليا، مصر\n\nالميزات:\n• الطلب العالي على مدار السنة\n• رطوبة الحبوب مهمة`,
            origin_en: 'Ukraine',
            origin_uk: 'Україна',
            origin_ru: 'Украина',
            origin_ar: 'أوكرانيا',
        },
        {
            slug: 'barley',
            categoryId: barleySubCat.id,
            name_uk: 'Ячмінь',
            name_en: 'Barley',
            name_ru: 'Ячмень',
            name_ar: 'شعير',
            desc_uk: `Призначення:\n• Кормовий\n• Пивоварний\n\nФорми експорту:\n• Насипом\n\nОсновні ринки:\nСаудівська Аравія, Китай, Туреччина\n\nОсобливості:\n• Пивоварний ячмінь дорожчий\n• Суворі вимоги до якості`,
            desc_en: `Purpose:\n• Feed\n• Brewing\n\nExport forms:\n• Bulk\n\nMain markets:\nSaudi Arabia, China, Turkey\n\nFeatures:\n• Brewing barley is more expensive\n• Strict quality requirements`,
            desc_ru: `Назначение:\n• Кормовой\n• Пивоваренный\n\nФормы экспорта:\n• Насыпью\n\nОсновные рынки:\nСаудовская Аравия, Китай, Турция\n\nОсобенности:\n• Пивоваренный ячмень дороже\n• Строгие требования к качеству`,
            desc_ar: `الغرض:\n• علفي\n• تخمير\n\nأشكال التصدير:\n• سائب\n\nالأسواق الرئيسية:\nالمملكة العربية السعودية، الصين، تركيا\n\nالميزات:\n• الشعير للتخمير أغلى\n• متطلبات الجودة الصارمة`,
            origin_en: 'Ukraine',
            origin_uk: 'Україна',
            origin_ru: 'Украина',
            origin_ar: 'أوكرانيا',
        },
        {
            slug: 'sunflower-oil',
            categoryId: sunflowerOilSubCat.id,
            name_uk: 'Соняшникова олія',
            name_en: 'Sunflower Oil',
            name_ru: 'Подсолнечное масло',
            name_ar: 'زيت عباد الشمس',
            desc_uk: `Види:\n• Рафінована\n• Нерафінована\n\nФорми експорту:\n• Наливом (танкери)\n• Пляшки, каністри\n\nОсновні ринки:\nІндія, Китай, ЄС, Близький Схід\n\nОсобливості:\n• Україна — світовий лідер\n• Висока маржинальність`,
            desc_en: `Types:\n• Refined\n• Unrefined\n\nExport forms:\n• In bulk (tankers)\n• Bottles, canisters\n\nMain markets:\nIndia, China, EU, Middle East\n\nFeatures:\n• Ukraine is a world leader\n• High margin`,
            desc_ru: `Виды:\n• Рафинированное\n• Нерафинированное\n\nФормы экспорта:\n• Наливом (танкеры)\n• Бутылки, канистры\n\nОсновные рынки:\nИндия, Китай, ЕС, Ближний Восток\n\nОсобенности:\n• Украина — мировой лидер\n• Высокая маржинальность`,
            desc_ar: `الأنواع:\n• مكرر\n• غير مكرر\n\nأشكال التصدير:\n• بالجملة (ناقلات)\n• زجاجات، علب\n\nالأسواق الرئيسية:\nالهند، الصين، الاتحاد الأوروبي، الشرق الأوسط\n\nالميزات:\n• أوكرانيا رائدة عالمية\n• هامش ربح عالي`,
            origin_en: 'Ukraine',
            origin_uk: 'Україна',
            origin_ru: 'Украина',
            origin_ar: 'أوكرانيا',
        },
        {
            slug: 'rapeseed-oil',
            categoryId: rapeseedOilSubCat.id,
            name_uk: 'Ріпакова олія',
            name_en: 'Rapeseed Oil',
            name_ru: 'Рапсовое масло',
            name_ar: 'زيت اللفت',
            desc_uk: `Призначення:\n• Харчова промисловість\n• Біодизель\n\nФорми експорту:\n• Наливом\n• Каністри\n\nОсновні ринки:\nЄС (Німеччина, Франція, Польща)\n\nОсобливості:\n• Стабільний попит\n• Часто експортується для енергетики`,
            desc_en: `Purpose:\n• Food industry\n• Biodiesel\n\nExport forms:\n• In bulk\n• Canisters\n\nMain markets:\nEU (Germany, France, Poland)\n\nFeatures:\n• Stable demand\n• Often exported for energy`,
            desc_ru: `Назначение:\n• Пищевая промышленность\n• Биодизель\n\nФормы экспорта:\n• Наливом\n• Канистры\n\nОсновные рынки:\nЕС (Германия, Франция, Польша)\n\nОсобенности:\n• Стабильный спрос\n• Часто экспортируется для энергетики`,
            desc_ar: `الغرض:\n• صناعة الأغذية\n• وقود الديزل الحيوي\n\nأشكال التصدير:\n• بالجملة\n• علب\n\nالأسواق الرئيسية:\nالاتحاد الأوروبي (ألمانيا، فرنسا، بولندا)\n\nالميزات:\n• الطلب المستقر\n• غالبًا ما يتم تصديره للطاقة`,
            origin_en: 'Ukraine',
            origin_uk: 'Україна',
            origin_ru: 'Украина',
            origin_ar: 'أوكرانيا',
        },
        {
            slug: 'soybeans',
            categoryId: soybeansSubCat.id,
            name_uk: 'Соєві боби та продукти переробки',
            name_en: 'Soybeans and Processed Products',
            name_ru: 'Соевые бобы и продукты переработки',
            name_ar: 'فول الصويا ومنتجات معالجة',
            desc_uk: `Види продукції:\n• Соєві боби\n• Соєвий шрот\n• Соєва олія\n\nОсновні ринки:\nЄС, Туреччина, Азія\n\nОсобливості:\n• Затребувана не-ГМО соя\n• Добре підходить для глибокої переробки`,
            desc_en: `Product types:\n• Soybeans\n• Soybean meal\n• Soybean oil\n\nMain markets:\nEU, Turkey, Asia\n\nFeatures:\n• Non-GMO soybeans are in demand\n• Good for deep processing`,
            desc_ru: `Виды продукции:\n• Соевые бобы\n• Соевый шрот\n• Соевое масло\n\nОсновные рынки:\nЕС, Турция, Азия\n\nОсобенности:\n• Востребована не-ГМО соя\n• Хорошо подходит для глубокой переработки`,
            desc_ar: `أنواع المنتجات:\n• فول الصويا\n• وجبة فول الصويا\n• زيت فول الصويا\n\nالأسواق الرئيسية:\nالاتحاد الأوروبي، تركيا، آسيا\n\nالميزات:\n• فول الصويا غير المعدل وراثيًا مطلوب\n• جيد للمعالجة العميقة`,
            origin_en: 'Ukraine',
            origin_uk: 'Україна',
            origin_ru: 'Украина',
            origin_ar: 'أوكرانيا',
        },
        {
            slug: 'sugar',
            categoryId: sugarSubCat.id,
            name_uk: 'Цукор',
            name_en: 'Sugar',
            name_ru: 'Сахар',
            name_ar: 'سكر',
            desc_uk: `Форма експорту:\n• Білий кристалічний\n• У мішках\n\nОсновні ринки:\nЄС, Близький Схід\n\nОсобливості:\n• Залежить від квот\n• Потрібні сертифікати походження`,
            desc_en: `Export form:\n• White crystalline\n• In bags\n\nMain markets:\nEU, Middle East\n\nFeatures:\n• Depends on quotas\n• Origin certificates required`,
            desc_ru: `Форма экспорта:\n• Белый кристаллический\n• В мешках\n\nОсновные рынки:\nЕС, Ближний Восток\n\nОсобенности:\n• Зависит от квот\n• Требуются сертификаты происхождения`,
            desc_ar: `شكل التصدير:\n• بلوري أبيض\n• في أكياس\n\nالأسواق الرئيسية:\nالاتحاد الأوروبي، الشرق الأوسط\n\nالميزات:\n• يعتمد على الحصص\n• شهادات المنشأ مطلوبة`,
            origin_en: 'Ukraine',
            origin_uk: 'Україна',
            origin_ru: 'Украина',
            origin_ar: 'أوكرانيا',
        },
        {
            slug: 'wheat-flour',
            categoryId: flourSubCat.id,
            name_uk: 'Пшеничне борошно',
            name_en: 'Wheat Flour',
            name_ru: 'Пшеничная мука',
            name_ar: 'دقيق القمح',
            desc_uk: `Форми експорту:\n• Мішки\n• Споживча упаковка\n\nОсновні ринки:\nЄС, Африка, Близький Схід\n\nОсобливості:\n• Вища додана вартість\n• Важливі бренд та упаковка`,
            desc_en: `Export forms:\n• Bags\n• Consumer packaging\n\nMain markets:\nEU, Africa, Middle East\n\nFeatures:\n• Higher added value\n• Brand and packaging are important`,
            desc_ru: `Формы экспорта:\n• Мешки\n• Потребительская упаковка\n\nОсновные рынки:\nЕС, Африка, Ближний Восток\n\nОсобенности:\n• Более высокая добавленная стоимость\n• Важны бренд и упаковка`,
            desc_ar: `أشكال التصدير:\n• أكياس\n• تغليف المستهلك\n\nالأسواق الرئيسية:\nالاتحاد الأوروبي، أفريقيا، الشرق الأوسط\n\nالميزات:\n• قيمة مضافة أعلى\n• العلامة التجارية والتعبئة مهمة`,
            origin_en: 'Ukraine',
            origin_uk: 'Україна',
            origin_ru: 'Украина',
            origin_ar: 'أوكرانيا',
        },
        {
            slug: 'corn-flour',
            categoryId: flourSubCat.id,
            name_uk: 'Кукурудзяне борошно',
            name_en: 'Corn Flour',
            name_ru: 'Кукурузная мука',
            name_ar: 'دقيق الذرة',
            desc_uk: `Форми експорту:\n• Мішки\n• Споживча упаковка\n\nОсновні ринки:\nЄС, Африка, Близький Схід\n\nОсобливості:\n• Вища додана вартість\n• Важливі бренд та упаковка`,
            desc_en: `Export forms:\n• Bags\n• Consumer packaging\n\nMain markets:\nEU, Africa, Middle East\n\nFeatures:\n• Higher added value\n• Brand and packaging are important`,
            desc_ru: `Формы экспорта:\n• Мешки\n• Потребительская упаковка\n\nОсновные рынки:\nЕС, Африка, Ближний Восток\n\nОсобенности:\n• Более высокая добавленная стоимость\n• Важны бренд и упаковка`,
            desc_ar: `أشكال التصدير:\n• أكياس\n• تغليف المستهلك\n\nالأسواق الرئيسية:\nالاتحاد الأوروبي، أفريقيا، الشرق الأوسط\n\nالميزات:\n• قيمة مضافة أعلى\n• العلامة التجارية والتعبئة مهمة`,
            origin_en: 'Ukraine',
            origin_uk: 'Україна',
            origin_ru: 'Украина',
            origin_ar: 'أوكرانيا',
        },
        {
            slug: 'buckwheat',
            categoryId: groatsSubCat.id,
            name_uk: 'Гречка',
            name_en: 'Buckwheat',
            name_ru: 'Гречка',
            name_ar: 'الحنطة السوداء',
            desc_uk: `Форми експорту:\n• Мішки\n• Споживча упаковка\n\nОсновні ринки:\nЄС, Африка, Близький Схід\n\nОсобливості:\n• Вища додана вартість\n• Важливі бренд та упаковка`,
            desc_en: `Export forms:\n• Bags\n• Consumer packaging\n\nMain markets:\nEU, Africa, Middle East\n\nFeatures:\n• Higher added value\n• Brand and packaging are important`,
            desc_ru: `Формы экспорта:\n• Мешки\n• Потребительская упаковка\n\nОсновные рынки:\nЕС, Африка, Ближний Восток\n\nОсобенности:\n• Более высокая добавленная стоимость\n• Важны бренд и упаковка`,
            desc_ar: `أشكال التصدير:\n• أكياس\n• تغليف المستهلك\n\nالأسواق الرئيسية:\nالاتحاد الأوروبي، أفريقيا، الشرق الأوسط\n\nالميزات:\n• قيمة مضافة أعلى\n• العلامة التجارية والتعبئة مهمة`,
            origin_en: 'Ukraine',
            origin_uk: 'Україна',
            origin_ru: 'Украина',
            origin_ar: 'أوكرانيا',
        },
        {
            slug: 'oats',
            categoryId: groatsSubCat.id,
            name_uk: 'Овес',
            name_en: 'Oats',
            name_ru: 'Овёс',
            name_ar: 'شوفان',
            desc_uk: `Форми експорту:\n• Мішки\n• Споживча упаковка\n\nОсновні ринки:\nЄС, Африка, Близький Схід\n\nОсобливості:\n• Вища додана вартість\n• Важливі бренд та упаковка`,
            desc_en: `Export forms:\n• Bags\n• Consumer packaging\n\nMain markets:\nEU, Africa, Middle East\n\nFeatures:\n• Higher added value\n• Brand and packaging are important`,
            desc_ru: `Формы экспорта:\n• Мешки\n• Потребительская упаковка\n\nОсновные рынки:\nЕС, Африка, Ближний Восток\n\nОсобенности:\n• Более высокая добавленная стоимость\n• Важны бренд и упаковка`,
            desc_ar: `أشكال التصدير:\n• أكياس\n• تغليف المستهلك\n\nالأسواق الرئيسية:\nالاتحاد الأوروبي، أفريقيا، الشرق الأوسط\n\nالميزات:\n• قيمة مضافة أعلى\n• العلامة التجارية والتعبئة مهمة`,
            origin_en: 'Ukraine',
            origin_uk: 'Україна',
            origin_ru: 'Украина',
            origin_ar: 'أوكرانيا',
        },
        {
            slug: 'poultry-meat',
            categoryId: poultrySubCat.id,
            name_uk: 'М\'ясо птиці',
            name_en: 'Poultry Meat',
            name_ru: 'Мясо птицы',
            name_ar: 'لحوم الدواجن',
            desc_uk: `Види:\n• Охолоджене\n• Заморожене\n\nОсновні ринки:\nЄС, Саудівська Аравія, ОАЕ\n\nОсобливості:\n• Суворі ветеринарні вимоги\n• Високий експортний потенціал`,
            desc_en: `Types:\n• Chilled\n• Frozen\n\nMain markets:\nEU, Saudi Arabia, UAE\n\nFeatures:\n• Strict veterinary requirements\n• High export potential`,
            desc_ru: `Виды:\n• Охлажденное\n• Замороженное\n\nОсновные рынки:\nЕС, Саудовская Аравия, ОАЭ\n\nОсобенности:\n• Строгие ветеринарные требования\n• Высокий экспортный потенциал`,
            desc_ar: `الأنواع:\n• مبرد\n• مجمد\n\nالأسواق الرئيسية:\nالاتحاد الأوروبي، المملكة العربية السعودية، الإمارات العربية المتحدة\n\nالميزات:\n• متطلبات بيطرية صارمة\n• إمكانيات تصدير عالية`,
            origin_en: 'Ukraine',
            origin_uk: 'Україна',
            origin_ru: 'Украина',
            origin_ar: 'أوكرانيا',
        },
        {
            slug: 'eggs',
            categoryId: eggsSubCat.id,
            name_uk: 'Яйця',
            name_en: 'Eggs',
            name_ru: 'Яйца',
            name_ar: 'بيض',
            desc_uk: `Форми:\n• Столові яйця\n• Яєчний порошок\n\nОсновні ринки:\nЄС, Близький Схід\n\nОсобливості:\n• Свіжі яйця — складна логістика\n• Порошок експортувати простіше`,
            desc_en: `Forms:\n• Table eggs\n• Egg powder\n\nMain markets:\nEU, Middle East\n\nFeatures:\n• Fresh eggs — complex logistics\n• Powder is easier to export`,
            desc_ru: `Формы:\n• Столовые яйца\n• Яичный порошок\n\nОсновные рынки:\nЕС, Ближний Восток\n\nОсобенности:\n• Свежие яйца — сложная логистика\n• Порошок экспортировать проще`,
            desc_ar: `الأشكال:\n• بيض المائدة\n• مسحوق البيض\n\nالأسواق الرئيسية:\nالاتحاد الأوروبي، الشرق الأوسط\n\nالميزات:\n• البيض الطازج - لوجستيات معقدة\n• المسحوق أسهل في التصدير`,
            origin_en: 'Ukraine',
            origin_uk: 'Україна',
            origin_ru: 'Украина',
            origin_ar: 'أوكرانيا',
        },
        {
            slug: 'honey',
            categoryId: honeySubCat.id,
            name_uk: 'Мед',
            name_en: 'Honey',
            name_ru: 'Мёд',
            name_ar: 'عسل',
            desc_uk: `Види:\n• Соняшниковий\n• Акацієвий\n• Різнотрав'я\n\nФорми експорту:\n• Бочки\n• Фасований\n\nОсновні ринки:\nЄС, Німеччина, США\n\nОсобливості:\n• Україна входить у топ світових експортерів\n• Важливий аналіз на антибіотики`,
            desc_en: `Types:\n• Sunflower\n• Acacia\n• Wildflower\n\nExport forms:\n• Barrels\n• Packaged\n\nMain markets:\nEU, Germany, USA\n\nFeatures:\n• Ukraine is among the top world exporters\n• Antibiotic analysis is important`,
            desc_ru: `Виды:\n• Подсолнечный\n• Акациевый\n• Разнотравье\n\nФормы экспорта:\n• Бочки\n• Фасованный\n\nОсновные рынки:\nЕС, Германия, США\n\nОсобенности:\n• Украина входит в топ мировых экспортеров\n• Важен анализ на антибиотики`,
            desc_ar: `الأنواع:\n• عباد الشمس\n• السنط\n• البرية\n\nأشكال التصدير:\n• براميل\n• معبأ\n\nالأسواق الرئيسية:\nالاتحاد الأوروبي، ألمانيا، الولايات المتحدة\n\nالميزات:\n• أوكرانيا من بين أكبر المصدرين في العالم\n• تحليل المضادات الحيوية مهم`,
            origin_en: 'Ukraine',
            origin_uk: 'Україна',
            origin_ru: 'Украина',
            origin_ar: 'أوكرانيا',
        },
    ];

    let created = 0;
    let errors = 0;

    for (const product of products) {
        try {
            await prisma.product.upsert({
                where: { slug: product.slug },
                update: {
                    ...product,
                },
                create: {
                    ...product,
                    moq_en: '20 MT',
                    moq_uk: '20 т',
                    moq_ru: '20 т',
                    moq_ar: '20 طن',
                    packaging_en: 'Bulk/Bags',
                    packaging_uk: 'Насипом/Мішки',
                    packaging_ru: 'Насыпью/Мешки',
                    packaging_ar: 'سائبة / أكياس',
                    incoterms_en: ['FOB', 'CIF', 'DDP'],
                    incoterms_uk: ['FOB', 'CIF', 'DDP'],
                    incoterms_ru: ['FOB', 'CIF', 'DDP'],
                    incoterms_ar: ['FOB', 'CIF', 'DDP'],
                    certifications_en: ['ISO', 'HACCP'],
                    certifications_uk: ['ISO', 'HACCP'],
                    certifications_ru: ['ISO', 'HACCP'],
                    certifications_ar: ['ISO', 'HACCP'],
                    images: [],
                },
            });
            created++;
            console.log(`✅ Створено: ${product.name_uk}`);
        } catch (error: any) {
            errors++;
            console.error(`❌ Помилка при створенні "${product.name_uk}":`, error.message);
        }
    }

    console.log(`\n✅ Готово! Створено: ${created} товарів, помилок: ${errors}\n`);

    const finalCount = await prisma.product.count();
    const finalCatCount = await prisma.category.count();
    console.log(`📊 Підсумок: ${finalCatCount} категорій, ${finalCount} товарів`);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

