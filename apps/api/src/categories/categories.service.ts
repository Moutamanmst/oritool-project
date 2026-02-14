import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class CategoriesService {
    constructor(private prisma: PrismaService) { }

    findAll(search?: string) {
        const where: Prisma.CategoryWhereInput = search ? {
            OR: [
                { name_en: { contains: search, mode: 'insensitive' } },
                { name_uk: { contains: search, mode: 'insensitive' } },
            ],
        } : {};

        return this.prisma.category.findMany({
            where,
            include: {
                children: true,
            },
        });
    }

    async update(id: string, data: Prisma.CategoryUpdateInput) {
        return this.prisma.category.update({
            where: { id },
            data,
        });
    }
}
