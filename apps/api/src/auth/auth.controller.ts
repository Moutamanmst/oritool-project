import { Controller, Post, Body, UnauthorizedException, BadRequestException, Get } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    @Post('login')
    async login(@Body() body: any) {
        if (!body.email || !body.password) {
            throw new BadRequestException('Email and password are required');
        }
        const user = await this.authService.validateUser(body.email, body.password);
        if (!user) {
            throw new UnauthorizedException();
        }
        return this.authService.login(user);
    }

  @Post('refresh')
  async refresh(@Body() body: { token: string }) {
    if (!body.token) {
      throw new BadRequestException('Token is required');
    }
    return this.authService.refreshToken(body.token);
  }

  @Post('create-admin')
  async createAdmin(@Body() body: { email?: string; password?: string }) {
    // Temporary endpoint to create admin (for development only)
    const email = body.email || 'admin@holding.com';
    const password = body.password || 'admin123';
    return this.authService.createAdmin(email, password);
  }
}
