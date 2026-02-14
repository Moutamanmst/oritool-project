"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
let ProductsService = class ProductsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll(params) {
        const { page, limit, search, categoryId, categorySlug } = params;
        const skip = (page - 1) * limit;
        const where = {
            ...(search && {
                OR: [
                    { name_en: { contains: search, mode: 'insensitive' } },
                    { name_uk: { contains: search, mode: 'insensitive' } },
                    { desc_en: { contains: search, mode: 'insensitive' } },
                ],
            }),
        };
        if (categoryId || categorySlug) {
            let rootCategoryId = categoryId;
            if (categorySlug && !rootCategoryId) {
                const root = await this.prisma.category.findUnique({
                    where: { slug: categorySlug },
                    select: { id: true }
                });
                if (root)
                    rootCategoryId = root.id;
            }
            if (rootCategoryId) {
                const allCategoryIds = await this.getDescendantCategoryIds(rootCategoryId);
                where.categoryId = {
                    in: [rootCategoryId, ...allCategoryIds]
                };
            }
            else {
                if (categorySlug)
                    where.category = { slug: categorySlug };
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
    async getDescendantCategoryIds(parentId) {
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
    async findOne(slug) {
        if (!slug) {
            throw new common_1.BadRequestException('Slug is required');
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
            throw new common_1.NotFoundException(`Product with slug ${slug} not found`);
        }
        return product;
    }
    async create(data) {
        if (!data.categoryId) {
            throw new common_1.BadRequestException('categoryId is required');
        }
        if (!data.slug) {
            data.slug = data.name_en?.toLowerCase().replace(/ /g, '-') + '-' + Date.now() + '-' + Math.random().toString(36).substring(2, 9);
        }
        const { categoryId, category, ...rest } = data;
        const categoryExists = await this.prisma.category.findUnique({
            where: { id: categoryId }
        });
        if (!categoryExists) {
            throw new common_1.NotFoundException(`Category with id ${categoryId} not found`);
        }
        const createData = {
            ...rest,
            category: {
                connect: { id: categoryId }
            }
        };
        try {
            return await this.prisma.product.create({
                data: createData,
            });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError) {
                if (error.code === 'P2002') {
                    throw new common_1.BadRequestException('A product with this slug already exists');
                }
            }
            throw error;
        }
    }
    async update(id, data) {
        const { categoryId, category, ...rest } = data;
        const updateData = {
            ...rest
        };
        if (categoryId) {
            const categoryExists = await this.prisma.category.findUnique({
                where: { id: categoryId }
            });
            if (!categoryExists) {
                throw new common_1.NotFoundException(`Category with id ${categoryId} not found`);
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
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError) {
                if (error.code === 'P2025') {
                    throw new common_1.NotFoundException(`Product with id ${id} not found`);
                }
            }
            throw error;
        }
    }
    async remove(id) {
        try {
            return await this.prisma.product.delete({
                where: { id },
            });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError) {
                if (error.code === 'P2025') {
                    throw new common_1.NotFoundException(`Product with id ${id} not found`);
                }
            }
            throw error;
        }
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ProductsService);
//# sourceMappingURL=products.service.js.map