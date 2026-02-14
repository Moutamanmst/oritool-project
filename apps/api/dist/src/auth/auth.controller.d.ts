import { AuthService } from './auth.service';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    login(body: any): Promise<{
        access_token: string;
    }>;
    refresh(body: {
        token: string;
    }): Promise<{
        access_token: string;
    }>;
    createAdmin(body: {
        email?: string;
        password?: string;
    }): Promise<{
        success: boolean;
        email: string;
    }>;
}
