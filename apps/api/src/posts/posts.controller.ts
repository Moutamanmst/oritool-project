import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { PostsService } from './posts.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('posts')
export class PostsController {
    constructor(private readonly postsService: PostsService) { }

    @Get()
    findAll(@Query('status') status?: string) {
        return this.postsService.findAll(status);
    }

    @Get(':slug')
    findOne(@Param('slug') slug: string) {
        return this.postsService.findOne(slug);
    }

    @Post()
    @UseGuards(JwtAuthGuard)
    create(@Body() data: any) {
        return this.postsService.create(data);
    }

    @Put(':id')
    @UseGuards(JwtAuthGuard)
    update(@Param('id') id: string, @Body() data: any) {
        return this.postsService.update(id, data);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    delete(@Param('id') id: string) {
        return this.postsService.delete(id);
    }
}
