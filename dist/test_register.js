"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./src/app.module");
const auth_service_1 = require("./src/auth/auth.service");
async function bootstrap() {
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule);
    const authService = app.get(auth_service_1.AuthService);
    try {
        const user = await authService.register({ email: 'test3@example.com', password: 'password' });
        console.log(user);
    }
    catch (e) {
        console.error("ERROR:");
        console.error(e);
    }
    await app.close();
}
bootstrap();
//# sourceMappingURL=test_register.js.map