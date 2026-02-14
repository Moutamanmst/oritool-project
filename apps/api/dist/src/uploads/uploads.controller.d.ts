export declare class UploadsController {
    getDirectory(): void;
    uploadFile(file: Express.Multer.File): {
        url: string;
    };
}
