import { CategoriesService } from './categories.service';
export declare class CategoriesController {
    private readonly categoriesService;
    constructor(categoriesService: CategoriesService);
    findAll(search?: string): import("@prisma/client").Prisma.PrismaPromise<({
        children: {
            slug: string;
            id: string;
            sortOrder: number;
            name_en: string;
            name_uk: string;
            name_ru: string;
            name_ar: string;
            desc_en: string | null;
            desc_uk: string | null;
            desc_ru: string | null;
            desc_ar: string | null;
            image: string | null;
            createdAt: Date;
            updatedAt: Date;
            parentId: string | null;
        }[];
    } & {
        slug: string;
        id: string;
        sortOrder: number;
        name_en: string;
        name_uk: string;
        name_ru: string;
        name_ar: string;
        desc_en: string | null;
        desc_uk: string | null;
        desc_ru: string | null;
        desc_ar: string | null;
        image: string | null;
        createdAt: Date;
        updatedAt: Date;
        parentId: string | null;
    })[]>;
    update(id: string, data: any): Promise<{
        slug: string;
        id: string;
        sortOrder: number;
        name_en: string;
        name_uk: string;
        name_ru: string;
        name_ar: string;
        desc_en: string | null;
        desc_uk: string | null;
        desc_ru: string | null;
        desc_ar: string | null;
        image: string | null;
        createdAt: Date;
        updatedAt: Date;
        parentId: string | null;
    }>;
}
