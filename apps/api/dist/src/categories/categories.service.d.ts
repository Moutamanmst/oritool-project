import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';
export declare class CategoriesService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(search?: string): Prisma.PrismaPromise<({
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
    update(id: string, data: Prisma.CategoryUpdateInput): Promise<{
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
