import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards, BadRequestException } from '@nestjs/common';
import { ProductsService } from './products.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('products')
export class ProductsController {
    constructor(private readonly productsService: ProductsService) { }

    @Get()
    findAll(
        @Query('page') page?: string,
        @Query('limit') limit?: string,
        @Query('search') search?: string,
        @Query('categoryId') categoryId?: string,
        @Query('category') categorySlug?: string,
        @Query('sortBy') sortBy?: string,
        @Query('sortOrder') sortOrder?: 'asc' | 'desc',
    ) {
        // Validate and sanitize page parameter
        let pageNum = 1;
        if (page) {
            pageNum = parseInt(page, 10);
            if (isNaN(pageNum) || pageNum < 1) {
                throw new BadRequestException('Page must be a positive integer');
            }
        }

        // Validate and sanitize limit parameter (max 100)
        let limitNum = 20;
        if (limit) {
            limitNum = parseInt(limit, 10);
            if (isNaN(limitNum) || limitNum < 1) {
                throw new BadRequestException('Limit must be a positive integer');
            }
            if (limitNum > 100) {
                limitNum = 100;
            }
        }

        return this.productsService.findAll({
            page: pageNum,
            limit: limitNum,
            search,
            categoryId,
            categorySlug,
            sortBy,
            sortOrder,
        });
    }

    @Get(':slug')
    findOne(@Param('slug') slug: string) {
        return this.productsService.findOne(slug);
    }

    @UseGuards(JwtAuthGuard)
    @Post()
    create(@Body() createProductDto: any) {
        return this.productsService.create(createProductDto);
    }

    @UseGuards(JwtAuthGuard)
    @Put(':id')
    update(@Param('id') id: string, @Body() updateProductDto: any) {
        return this.productsService.update(id, updateProductDto);
    }

    @UseGuards(JwtAuthGuard)
    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.productsService.remove(id);
    }
}
