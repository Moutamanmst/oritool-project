
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('Seeding Products V2 (STRICT CLEAN)...');

    // STRICT CLEANUP: User requested ONLY the provided items.
    // Deleting all existing products and categories first.
    console.log('Deleting ALL existing products and categories...');
    await prisma.product.deleteMany({});
    await prisma.category.deleteMany({});
    console.log('Cleanup complete.');

    // Categories and their products
    const data = [
        {
            slug: 'wheat',
            name_en: 'Wheat', name_uk: 'Пшениця', name_ru: 'Пшеница', name_ar: 'قمح',
            image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=800",
            products: [
                {
                    slug: 'food-wheat',
                    name_en: 'Food Wheat', name_uk: 'Продовольча Пшениця', name_ru: 'Продовольственная Пшеница', name_ar: 'قمح غذائي',
                    desc_uk: 'Види: м’яка, тверда. Основні ринки: ЄС, Єгипет, Туреччина, Близький Схід, Африка. Ціна залежить від вмісту протеїну та клейковини.',
                    desc_en: 'Types: Soft, Hard. Main Markets: EU, Egypt, Turkey, Middle East, Africa. Price depends on protein and gluten content.',
                    desc_ru: 'Виды: мягкая, твердая. Основные рынки: ЕС, Египет, Турция, Ближний Восток, Африка. Цена зависит от содержания протеина и клейковины.',
                    desc_ar: 'الأنواع: طري، صلب. الأسواق الرئيسية: الاتحاد الأوروبي، مصر، تركيا، الشرق الأوسط، أفريقيا. يعتمد السعر على محتوى البروتين والجلوتين.',
                    packaging_uk: 'Насипом, У мішках / біг-бегах',
                    packaging_en: 'Bulk, Bags / Big Bags',
                    packaging_ru: 'Насыпью, В мешках / биг-бегах',
                    packaging_ar: 'سائب، أكياس / أكياس كبيرة',
                    certifications_uk: ['Сертифікати якості', 'Фітосанітарні документи'],
                    certifications_en: ['Quality Certificates', 'Phytosanitary Documents'],
                    images: ["https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=800"]
                },
                {
                    slug: 'feed-wheat',
                    name_en: 'Feed Wheat', name_uk: 'Фуражна Пшениця', name_ru: 'Фуражная Пшеница', name_ar: 'قمح علفي',
                    desc_uk: 'Використовується для корму тварин. Основні ринки: ЄС, Єгипет, Туреччина, Близький Схід, Африка.',
                    desc_en: 'Used for animal feed. Main Markets: EU, Egypt, Turkey, Middle East, Africa.',
                    desc_ru: 'Используется для корма животных. Основные рынки: ЕС, Египет, Турция, Ближний Восток, Африка.',
                    desc_ar: 'يستخدم كعلف للحيوانات. الأسواق الرئيسية: الاتحاد الأوروبي، مصر، تركيا، الشرق الأوسط، أفريقيا.',
                    packaging_uk: 'Насипом',
                    packaging_en: 'Bulk',
                    packaging_ru: 'Насыпью',
                    packaging_ar: 'سائب',
                    images: ["https://images.unsplash.com/photo-1542601906990-24ccd08d7455?auto=format&fit=crop&q=80&w=800"]
                }
            ]
        },
        {
            slug: 'corn',
            name_en: 'Corn', name_uk: 'Кукурудза', name_ru: 'Кукуруза', name_ar: 'ذرة',
            image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&q=80&w=800",
            products: [
                {
                    slug: 'corn-grain',
                    name_en: 'Corn', name_uk: 'Кукурудза', name_ru: 'Кукуруза', name_ar: 'ذرة',
                    desc_uk: 'Призначення: Корми для тварин, переробка (крохмаль, спирт, біоетанол). Ринки: ЄС, Китай, Іспанія, Італія, Єгипет. Важлива вологість зерна.',
                    desc_en: 'Purpose: Animal feed, processing (starch, alcohol, bioethanol). Markets: EU, China, Spain, Italy, Egypt. Moisture content is important.',
                    desc_ru: 'Назначение: Корма для животных, переработка (крахмал, спирт, биоэтанол). Рынки: ЕС, Китай, Испания, Италия, Египет. Важна влажность зерна.',
                    desc_ar: 'الغرض: علف الحيوانات، المعالجة (النشا، الكحول، الإيثانول الحيوي). الأسواق: الاتحاد الأوروبي، الصين، إسبانيا، إيطاليا، مصر. محتوى الرطوبة مهم.',
                    packaging_uk: 'Насипом, У контейнерах',
                    packaging_en: 'Bulk, Containers',
                    packaging_ru: 'Насыпью, В контейнерах',
                    packaging_ar: 'سائب، حاويات',
                    images: ["https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&q=80&w=800"]
                }
            ]
        },
        {
            slug: 'barley',
            name_en: 'Barley', name_uk: 'Ячмінь', name_ru: 'Ячмень', name_ar: 'شعير',
            image: "https://images.unsplash.com/photo-1573059223706-e79435b6f700?auto=format&fit=crop&q=80&w=800",
            products: [
                {
                    slug: 'feed-barley',
                    name_en: 'Feed Barley', name_uk: 'Кормовий Ячмінь', name_ru: 'Кормовой Ячмень', name_ar: 'شعير علفي',
                    desc_uk: 'Ринки: Саудівська Аравія, Китай, Туреччина. Суворі вимоги до якості.',
                    desc_en: 'Markets: Saudi Arabia, China, Turkey. Strict quality requirements.',
                    desc_ru: 'Рынки: Саудовская Аравия, Китай, Турция. Строгие требования к качеству.',
                    desc_ar: 'الأسواق: السعودية، الصين، تركيا. متطلبات جودة صارمة.',
                    packaging_uk: 'Насипом',
                    packaging_en: 'Bulk',
                    images: ["https://images.unsplash.com/photo-1573059223706-e79435b6f700?auto=format&fit=crop&q=80&w=800"]
                },
                {
                    slug: 'malting-barley',
                    name_en: 'Malting Barley', name_uk: 'Пивоварний Ячмінь', name_ru: 'Пивоваренный Ячмень', name_ar: 'شعير للتخمير',
                    desc_uk: 'Вища вартість. Призначення: пивоваріння. Ринки: Саудівська Аравія, Китай, Туреччина.',
                    desc_en: 'Higher value. Purpose: Brewing. Markets: Saudi Arabia, China, Turkey.',
                    desc_ru: 'Более высокая стоимость. Назначение: пивоварение. Рынки: Саудовская Аравия, Китай, Турция.',
                    desc_ar: 'قيمة أعلى. الغرض: تخمير. الأسواق: السعودية، الصين، تركيا.',
                    packaging_uk: 'Насипом',
                    packaging_en: 'Bulk',
                    images: ["https://pl.all.biz/img/pl/catalog/152349.jpeg"]
                }
            ]
        },
        {
            slug: 'sunflower-oil',
            name_en: 'Sunflower Oil', name_uk: 'Соняшникова олія', name_ru: 'Подсолнечное масло', name_ar: 'زيت عباد الشمس',
            image: "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&q=80&w=800",
            products: [
                {
                    slug: 'refined-sunflower-oil',
                    name_en: 'Refined Sunflower Oil', name_uk: 'Рафінована Соняшникова олія', name_ru: 'Рафинированное подсолнечное масло', name_ar: 'زيت عباد الشمس المكرر',
                    desc_uk: 'Україна — світовий лідер. Ринки: Індія, Китай, ЄС, Близький Схід.',
                    desc_en: 'Ukraine is a world leader. Markets: India, China, EU, Middle East.',
                    desc_ru: 'Украина — мировой лидер. Рынки: Индия, Китай, ЕС, Ближний Восток.',
                    desc_ar: 'أوكرانيا رائدة عالمياً. الأسواق: الهند، الصين، الاتحاد الأوروبي، الشرق الأوسط.',
                    packaging_uk: 'Пляшки, каністри',
                    packaging_en: 'Bottles, Jerry Cans',
                    images: ["https://m.media-amazon.com/images/I/71p0N+h+h+L._SL1500_.jpg"]
                },
                {
                    slug: 'unrefined-sunflower-oil',
                    name_en: 'Unrefined Sunflower Oil', name_uk: 'Нерафінована Соняшникова олія', name_ru: 'Нерафинированное подсолнечное масло', name_ar: 'زيت عباد الشمس غير المكرر',
                    desc_uk: 'Експорт наливом (танкери). Висока маржинальність.',
                    desc_en: 'Bulk export (tankers). High margin.',
                    desc_ru: 'Экспорт наливом (танкеры). Высокая маржинальность.',
                    desc_ar: 'تصدير سائب (ناقلات). هامش ربح مرتفع.',
                    packaging_uk: 'Наливом (танкери)',
                    packaging_en: 'Bulk (Tankers)',
                    images: ["https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=800"]
                }
            ]
        },
        {
            slug: 'rapeseed-oil',
            name_en: 'Rapeseed Oil', name_uk: 'Ріпакова олія', name_ru: 'Рапсовое масло', name_ar: 'زيت بذور اللفت',
            image: "https://images.unsplash.com/photo-1522566270440-6644f2d3a778?auto=format&fit=crop&q=80&w=800",
            products: [
                {
                    slug: 'rapeseed-oil-product',
                    name_en: 'Rapeseed Oil', name_uk: 'Ріпакова олія', name_ru: 'Рапсовое масло', name_ar: 'زيت بذور اللفت',
                    desc_uk: 'Призначення: Харчова промисловість, Біодизель. Ринки: ЄС (Німеччина, Франція, Польща). Стабільний попит.',
                    desc_en: 'Purpose: Food Industry, Biodiesel. Markets: EU (Germany, France, Poland). Stable demand.',
                    desc_ru: 'Назначение: Пищевая промышленность, Биодизель. Рынки: ЕС (Германия, Франция, Польша). Стабильный спрос.',
                    desc_ar: 'الغرض: الصناعات الغذائية، وقود الديزل الحيوي. الأسواق: الاتحاد الأوروبي (ألمانيا، فرنسا، بولندا). طلب مستقر.',
                    packaging_uk: 'Наливом, Каністри',
                    packaging_en: 'Bulk, Jerry Cans',
                    images: ["https://images.unsplash.com/photo-1522566270440-6644f2d3a778?auto=format&fit=crop&q=80&w=800"]
                }
            ]
        },
        {
            slug: 'soybeans',
            name_en: 'Soybeans & Products', name_uk: 'Соєві боби та продукти', name_ru: 'Соевые бобы и продукты', name_ar: 'فول الصويا ومنتجاته',
            image: "https://images.unsplash.com/photo-1559815033-55913ef45938?auto=format&fit=crop&q=80&w=800",
            products: [
                {
                    slug: 'whole-soybeans',
                    name_en: 'Soybeans', name_uk: 'Соєві боби', name_ru: 'Соевые бобы', name_ar: 'فول الصويا',
                    desc_uk: 'Затребувана не-ГМО соя. Добре підходить для глибокої переробки. Ринки: ЄС, Туреччина, Азія.',
                    desc_en: 'Non-GMO soy is in demand. Good for deep processing. Markets: EU, Turkey, Asia.',
                    desc_ru: 'Востребована не-ГМО соя. Хорошо подходит для глубокой переработки. Рынки: ЕС, Турция, Азия.',
                    desc_ar: 'فول الصويا غير المعدل وراثياً مطلوب. جيد للمعالجة العميقة. الأسواق: الاتحاد الأوروبي، تركيا، آسيا.',
                    images: ["https://images.unsplash.com/photo-1559815033-55913ef45938?auto=format&fit=crop&q=80&w=800"]
                },
                {
                    slug: 'soybean-meal',
                    name_en: 'Soybean Meal', name_uk: 'Соєвий шрот', name_ru: 'Соевый шрот', name_ar: 'وجبة فول الصويا',
                    desc_uk: 'Продукт переробки сої. Високий вміст білка.',
                    desc_en: 'Soy processing product. High protein content.',
                    desc_ru: 'Продукт переработки сои. Высокое содержание белка.',
                    desc_ar: 'منتج معالجة الصويا. محتوى عالي من البروتين.',
                    images: ["https://upload.wikimedia.org/wikipedia/commons/2/23/Soybean_meal.JPG"]
                },
                {
                    slug: 'soybean-oil',
                    name_en: 'Soybean Oil', name_uk: 'Соєва олія', name_ru: 'Соевое масло', name_ar: 'زيت الصويا',
                    desc_uk: 'Харчова олія з сої.',
                    desc_en: 'Edible oil from soybeans.',
                    desc_ru: 'Пищевое масло из сои.',
                    desc_ar: 'زيت صالح للأكل من فول الصويا.',
                    images: ["https://images.unsplash.com/photo-1620706857370-e1b9770e8bb1?auto=format&fit=crop&q=80&w=800"]
                }
            ]
        },
        {
            slug: 'sugar',
            name_en: 'Sugar', name_uk: 'Цукор', name_ru: 'Сахар', name_ar: 'سكر',
            image: "https://images.unsplash.com/photo-1518843875459-f738682238a6?auto=format&fit=crop&q=80&w=800",
            products: [
                {
                    slug: 'white-sugar',
                    name_en: 'White Crystal Sugar', name_uk: 'Білий кристалічний цукор', name_ru: 'Белый кристаллический сахар', name_ar: 'سكر أبيض بلوري',
                    desc_uk: 'Залежить від квот. Потрібні сертифікати походження. Ринки: ЄС, Близький Схід.',
                    desc_en: 'Depends on quotas. Certificate of origin required. Markets: EU, Middle East.',
                    desc_ru: 'Зависит от квот. Требуются сертификаты происхождения. Рынки: ЕС, Ближний Восток.',
                    desc_ar: 'يعتمد على الحصص. شهادة المنشأ مطلوبة. الأسواق: الاتحاد الأوروبي، الشرق الأوسط.',
                    packaging_uk: 'У мішках',
                    packaging_en: 'Bags',
                    images: ["https://images.unsplash.com/photo-1518843875459-f738682238a6?auto=format&fit=crop&q=80&w=800"]
                }
            ]
        },
        {
            slug: 'flour-groats',
            name_en: 'Flour & Groats', name_uk: 'Борошно та крупи', name_ru: 'Мука и крупы', name_ar: 'دقيق وحبوب',
            image: "https://images.unsplash.com/photo-1627485937980-221c88ac04f9?auto=format&fit=crop&q=80&w=800",
            products: [
                {
                    slug: 'wheat-flour',
                    name_en: 'Wheat Flour', name_uk: 'Пшеничне борошно', name_ru: 'Пшеничная мука', name_ar: 'دقيق القمح',
                    desc_uk: 'Вища додана вартість. Важливі бренд та упаковка. Ринки: ЄС, Африка, Близький Схід.',
                    desc_en: 'Higher added value. Brand and packaging are important. Markets: EU, Africa, Middle East.',
                    desc_ru: 'Более высокая добавленная стоимость. Важны бренд и упаковка. Рынки: ЕС, Африка, Ближний Восток.',
                    desc_ar: 'قيمة مضافة أعلى. العلامة التجارية والتغليف مهمان. الأسواق: الاتحاد الأوروبي، أفريقيا، الشرق الأوسط.',
                    packaging_uk: 'Мішки, Споживча упаковка',
                    packaging_en: 'Bags, Retail Packaging',
                    images: ["https://images.unsplash.com/photo-1627485937980-221c88ac04f9?auto=format&fit=crop&q=80&w=800"]
                },
                {
                    slug: 'corn-flour',
                    name_en: 'Corn Flour', name_uk: 'Кукурудзяне борошно', name_ru: 'Кукурузная мука', name_ar: 'دقيق الذرة',
                    desc_uk: 'Використовується в харчовій промисловості.',
                    desc_en: 'Used in food industry.',
                    desc_ru: 'Используется в пищевой промышленности.',
                    desc_ar: 'يستخدم في صناعة الأغذية.',
                    images: ["https://thumbs.dreamstime.com/b/corn-flour-bowl-wooden-spoon-isolated-white-background-35583626.jpg"]
                },
                {
                    slug: 'buckwheat',
                    name_en: 'Buckwheat', name_uk: 'Гречка', name_ru: 'Гречка', name_ar: 'حنطة سوداء',
                    desc_uk: 'Популярна крупа.',
                    desc_en: 'Popular groat.',
                    desc_ru: 'Популярная крупа.',
                    desc_ar: 'حبوب شائعة.',
                    images: ["https://images.unsplash.com/photo-1505575967455-40e256f73376?auto=format&fit=crop&q=80&w=800"]
                },
                {
                    slug: 'oats',
                    name_en: 'Oats', name_uk: 'Овес', name_ru: 'Овес', name_ar: 'شوفان',
                    desc_uk: 'Використовується для пластівців та каш.',
                    desc_en: 'Used for flakes and porridges.',
                    desc_ru: 'Используется для хлопьев и каш.',
                    desc_ar: 'يستخدم للرقائق والعصيدة.',
                    images: ["https://images.unsplash.com/photo-1549480017-d76466a4b7e8?auto=format&fit=crop&q=80&w=800"]
                }
            ]
        },
        {
            slug: 'poultry',
            name_en: 'Poultry Meat', name_uk: 'М’ясо птиці', name_ru: 'Мясо птицы', name_ar: 'لحوم الدواجن',
            image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&q=80&w=800",
            products: [
                {
                    slug: 'chilled-poultry',
                    name_en: 'Chilled Poultry', name_uk: 'Охолоджене м’ясо птиці', name_ru: 'Охлажденное мясо птицы', name_ar: 'دواجن مبردة',
                    desc_uk: 'Суворі ветеринарні вимоги. Високий експортний потенціал. Ринки: ЄС, Саудівська Аравія, ОАЕ.',
                    desc_en: 'Strict veterinary requirements. High export potential. Markets: EU, Saudi Arabia, UAE.',
                    desc_ru: 'Строгие ветеринарные требования. Высокий экспортный потенциал. Рынки: ЕС, Саудовская Аравия, ОАЭ.',
                    desc_ar: 'متطلبات بيطرية صارمة. إمكانات تصدير عالية. الأسواق: الاتحاد الأوروبي، السعودية، الإمارات.',
                    images: ["https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&q=80&w=800"]
                },
                {
                    slug: 'frozen-poultry',
                    name_en: 'Frozen Poultry', name_uk: 'Заморожене м’ясо птиці', name_ru: 'Замороженное мясо птицы', name_ar: 'دواجن مجمدة',
                    desc_uk: 'Зручно для транспортування.',
                    desc_en: 'Convenient for transport.',
                    desc_ru: 'Удобно для транспортировки.',
                    desc_ar: 'ملائم للنقل.',
                    images: ["https://www.shutterstock.com/image-photo/raw-frozen-chicken-legs-on-600nw-1936195513.jpg"]
                }
            ]
        },
        {
            slug: 'eggs',
            name_en: 'Eggs', name_uk: 'Яйця', name_ru: 'Яйца', name_ar: 'بيض',
            image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&q=80&w=800",
            products: [
                {
                    slug: 'table-eggs',
                    name_en: 'Table Eggs', name_uk: 'Столові яйця', name_ru: 'Столовые яйца', name_ar: 'بيض المائدة',
                    desc_uk: 'Свіжі яйця — складна логістика. Ринки: ЄС, Близький Схід.',
                    desc_en: 'Fresh eggs — complex logistics. Markets: EU, Middle East.',
                    desc_ru: 'Свежие яйца — сложная логистика. Рынки: ЕС, Ближний Восток.',
                    desc_ar: 'بيض طازج — لوجستيات معقدة. الأسواق: الاتحاد الأوروبي، الشرق الأوسط.',
                    images: ["https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&q=80&w=800"]
                },
                {
                    slug: 'egg-powder',
                    name_en: 'Egg Powder', name_uk: 'Яєчний порошок', name_ru: 'Яичный порошок', name_ar: 'مسحوق البيض',
                    desc_uk: 'Експортувати простіше, ніж свіжі яйця.',
                    desc_en: 'Easier to export than fresh eggs.',
                    desc_ru: 'Экспортировать проще, чем свежие яйца.',
                    desc_ar: 'تصديره أسهل من البيض الطازج.',
                    images: ["https://sc04.alicdn.com/kf/H8352613dabe3482a878bd6255734df21O.jpg"]
                }
            ]
        },
        {
            slug: 'honey',
            name_en: 'Honey', name_uk: 'Мед', name_ru: 'Мёд', name_ar: 'عسل',
            image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=800",
            products: [
                {
                    slug: 'sunflower-honey',
                    name_en: 'Sunflower Honey', name_uk: 'Соняшниковий Мед', name_ru: 'Подсолнечный Мед', name_ar: 'عسل عباد الشمس',
                    desc_uk: 'Україна входить у топ світових експортерів. Важливий аналіз на антибіотики. Ринки: ЄС, Німеччина, США.',
                    desc_en: 'Ukraine is a top world exporter. Antibiotic analysis required. Markets: EU, Germany, USA.',
                    desc_ru: 'Украина входит в топ мировых экспортеров. Важен анализ на антибиотики. Рынки: ЕС, Германия, США.',
                    desc_ar: 'أوكرانيا من كبار المصدرين عالمياً. تحليل المضادات الحيوية مهم. الأسواق: الاتحاد الأوروبي، ألمانيا، الولايات المتحدة.',
                    packaging_uk: 'Бочки, Фасований',
                    packaging_en: 'Barrels, Retail',
                    images: ["https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=800"]
                },
                {
                    slug: 'acacia-honey',
                    name_en: 'Acacia Honey', name_uk: 'Акацієвий Мед', name_ru: 'Акациевый Мед', name_ar: 'عسل الأكاسيا',
                    desc_uk: 'Високоякісний мед.',
                    desc_en: 'High quality honey.',
                    desc_ru: 'Высококачественный мед.',
                    desc_ar: 'عسل عالي الجودة.',
                    images: ["https://images.unsplash.com/photo-1471943311424-6469606699bc?auto=format&fit=crop&q=80&w=800"]
                },
                {
                    slug: 'polyfloral-honey',
                    name_en: 'Polyfloral Honey', name_uk: 'Мед Різнотрав’я', name_ru: 'Мед Разнотравье', name_ar: 'عسل متعدد الأزهار',
                    desc_uk: 'Натуральний мед з різних трав.',
                    desc_en: 'Natural honey from various herbs.',
                    desc_ru: 'Натуральный мед с разных трав.',
                    desc_ar: 'عسل طبيعي من أعشاب مختلفة.',
                    images: ["https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=800"]
                }
            ]
        }
    ];


    let order = 0;

    for (const catData of data) {
        order += 10;
        const { products, ...catFields } = catData;

        console.log(`Processing category: ${catFields.name_en}`);

        const category = await prisma.category.create({
            data: {
                ...catFields,
                sortOrder: order
            }
        });

        for (const prodData of products) {
            console.log(`  Processing product: ${prodData.name_en}`);

            await prisma.product.create({
                data: {
                    ...prodData,
                    categoryId: category.id
                }
            });
        }
    }

    console.log('Seeding completed successfully.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
