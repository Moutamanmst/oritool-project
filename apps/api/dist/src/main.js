"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = require("dotenv");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
(0, dotenv_1.config)();
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.enableCors({
        origin: ['http://localhost:3001', 'http://127.0.0.1:3001', 'http://localhost:3000'],
        credentials: true,
    });
    const port = process.env.PORT ?? 3000;
    await app.listen(port, '0.0.0.0');
    console.log(`🚀 API сервер запущено на http://0.0.0.0:${port}`);
    console.log(`📡 Доступний на http://localhost:${port} та http://127.0.0.1:${port}`);
}
bootstrap();
//# sourceMappingURL=main.js.map