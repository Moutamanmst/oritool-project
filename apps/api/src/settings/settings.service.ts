import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SettingsService {
  constructor(private prisma: PrismaService) {}

  async getSettings() {
    let settings = await this.prisma.settings.findUnique({
      where: { id: 'main' },
    });

    if (!settings) {
      // Create default settings if they don't exist
      settings = await this.prisma.settings.create({
        data: { id: 'main', logoUrl: null },
      });
    }

    return settings;
  }

  async updateSettings(data: { logoUrl?: string | null }) {
    let settings = await this.prisma.settings.findUnique({
      where: { id: 'main' },
    });

    if (!settings) {
      settings = await this.prisma.settings.create({
        data: { id: 'main', ...data },
      });
    } else {
      settings = await this.prisma.settings.update({
        where: { id: 'main' },
        data,
      });
    }

    return settings;
  }
}

