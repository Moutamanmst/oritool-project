import { SettingsService } from './settings.service';
export declare class SettingsController {
    private settingsService;
    constructor(settingsService: SettingsService);
    getSettings(): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        logoUrl: string | null;
    }>;
    updateSettings(data: {
        logoUrl?: string | null;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        logoUrl: string | null;
    }>;
}
