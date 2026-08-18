"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateMemoryDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_memory_dto_1 = require("./create-memory.dto");
class UpdateMemoryDto extends (0, swagger_1.PartialType)(create_memory_dto_1.CreateMemoryDto) {
}
exports.UpdateMemoryDto = UpdateMemoryDto;
//# sourceMappingURL=update-memory.dto.js.map