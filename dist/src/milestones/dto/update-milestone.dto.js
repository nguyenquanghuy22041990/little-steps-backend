"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateMilestoneDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_milestone_dto_1 = require("./create-milestone.dto");
class UpdateMilestoneDto extends (0, swagger_1.PartialType)(create_milestone_dto_1.CreateMilestoneDto) {
}
exports.UpdateMilestoneDto = UpdateMilestoneDto;
//# sourceMappingURL=update-milestone.dto.js.map