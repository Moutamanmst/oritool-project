import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class PostsService {
    constructor(private prisma: PrismaService) { }

    findAll(status?: string) {
        const where: Prisma.PostWhereInput = {
            ...(status ? { status } : { status: 'PUBLISHED' }),
        };

        return this.prisma.post.findMany({
            where,
            orderBy: {
                publishedAt: 'desc',
            },
        });
    }

    findOne(slug: string) {
        return this.prisma.post.findUnique({
            where: { slug },
        });
    }

    create(data: Prisma.PostCreateInput) {
        return this.prisma.post.create({
            data,
        });
    }

    update(id: string, data: Prisma.PostUpdateInput) {
        return this.prisma.post.update({
            where: { id },
            data,
        });
    }

    delete(id: string) {
        return this.prisma.post.delete({
            where: { id },
        });
    }
}
