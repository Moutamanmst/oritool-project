import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

interface FindAllParams {
    page: number;
    limit: number;
    search?: string;
    categoryId?: string;
    categorySlug?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}

@Injectable()
export class ProductsService {
    constructor(private prisma: PrismaService) { }

    async findAll(params: FindAllParams) {
        const { page, limit, search, categoryId, categorySlug } = params;
        const skip = (page - 1) * limit;

        // Base where clause
        const where: Prisma.ProductWhereInput = {
            ...(search && {
                OR: [
                    { name_en: { contains: search, mode: 'insensitive' } },
                    { name_uk: { contains: search, mode: 'insensitive' } },
                    { desc_en: { contains: search, mode: 'insensitive' } },
                ],
            }),
        };

        // Recursive Category Logic
        // If filtering by category (slug or id), we need to find all descendant category IDs
        if (categoryId || categorySlug) {
            let rootCategoryId = categoryId;

            // If we only have slug, resolve to ID first
            if (categorySlug && !rootCategoryId) {
                const root = await this.prisma.category.findUnique({
                    where: { slug: categorySlug },
                    select: { id: true }
                });
                if (root) rootCategoryId = root.id;
            }

            if (rootCategoryId) {
                // Find all descendants (naive recursive fetch or raw query)
                // Since depth is likely shallow, valid approach: fetch all and filter in JS or recursive CTE
                // For simplicity/performance in small sets, we can use a helper to get all IDs
                const allCategoryIds = await this.getDescendantCategoryIds(rootCategoryId);
                where.categoryId = {
                    in: [rootCategoryId, ...allCategoryIds]
                };
            } else {
                // Slugs provided but not found -> return empty or just let it fail
                // If the category doesn't exist, we probably shouldn't return anything
                if (categorySlug) where.category = { slug: categorySlug }; // Fallback to original strict check which will likely return 0
            }
        }

        const [data, total] = await Promise.all([
            this.prisma.product.findMany({
                where,
                take: limit,
                skip,
                include: {
                    category: true,
                },
                orderBy: {
                    [params.sortBy || 'createdAt']: params.sortOrder || 'desc'
                },
            }),
            this.prisma.product.count({ where }),
        ]);

        return {
            data,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    // Helper to recursively get all subcategory IDs
    private async getDescendantCategoryIds(parentId: string): Promise<string[]> {
        const children = await this.prisma.category.findMany({
            where: { parentId },
            select: { id: true }
        });

        let ids = children.map(c => c.id);

        for (const child of children) {
            const subIds = await this.getDescendantCategoryIds(child.id);
            ids = [...ids, ...subIds];
        }

        return ids;
    }

    async findOne(slug: string) {
        if (!slug) {
            throw new BadRequestException('Slug is required');
        }
        const product = await this.prisma.product.findUnique({
            where: { slug },
            include: {
                category: {
                    include: {
                        parent: true
                    }
                },
            },
        });

        if (!product) {
            throw new NotFoundException(`Product with slug ${slug} not found`);
        }

        return product;
    }

    async create(data: any) {
        if (!data.categoryId) {
            throw new BadRequestException('categoryId is required');
        }

        // Ensure slug
        if (!data.slug) {
            data.slug = data.name_en?.toLowerCase().replace(/ /g, '-') + '-' + Date.now() + '-' + Math.random().toString(36).substring(2, 9);
        }

        // Handle category relation
        const { categoryId, category, ...rest } = data;

        // Verify category exists
        const categoryExists = await this.prisma.category.findUnique({
            where: { id: categoryId }
        });

        if (!categoryExists) {
            throw new NotFoundException(`Category with id ${categoryId} not found`);
        }

        const createData: Prisma.ProductCreateInput = {
            ...rest,
            category: {
                connect: { id: categoryId }
            }
        };

        try {
            return await this.prisma.product.create({
                data: createData,
            });
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                if (error.code === 'P2002') {
                    throw new BadRequestException('A product with this slug already exists');
                }
            }
            throw error;
        }
    }

    async update(id: string, data: any) {
        // Handle category relation
        const { categoryId, category, ...rest } = data;

        const updateData: Prisma.ProductUpdateInput = {
            ...rest
        };

        if (categoryId) {
            // Verify category exists
            const categoryExists = await this.prisma.category.findUnique({
                where: { id: categoryId }
            });

            if (!categoryExists) {
                throw new NotFoundException(`Category with id ${categoryId} not found`);
            }

            updateData.category = {
                connect: { id: categoryId }
            };
        }

        try {
            return await this.prisma.product.update({
                where: { id },
                data: updateData,
            });
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                if (error.code === 'P2025') {
                    throw new NotFoundException(`Product with id ${id} not found`);
                }
            }
            throw error;
        }
    }

    async remove(id: string) {
        try {
            return await this.prisma.product.delete({
                where: { id },
            });
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError) {
                if (error.code === 'P2025') {
                    throw new NotFoundException(`Product with id ${id} not found`);
                }
            }
            throw error;
        }
    }
}
