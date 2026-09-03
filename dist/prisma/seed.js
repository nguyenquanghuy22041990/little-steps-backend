"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
const pg_1 = require("pg");
const dotenv = __importStar(require("dotenv"));
dotenv.config();
const pool = new pg_1.Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === 'production' || process.env.DATABASE_URL?.includes('render.com')
        ? { rejectUnauthorized: false }
        : undefined
});
const adapter = new adapter_pg_1.PrismaPg(pool);
const prisma = new client_1.PrismaClient({ adapter });
async function main() {
    console.log('Seeding dummy user...');
    const DUMMY_USER_ID = 'd1b764cb-58a4-47ed-87cb-1555df6d0b57';
    const dummyPasswordHash = '$2b$10$EP6Yh/uA/lHpx7gq0w/4uOXyGkEw7xHhHhO4Fw0/tG3Z3H1W/3F3K';
    await prisma.user.upsert({
        where: { id: DUMMY_USER_ID },
        update: {
            email: 'test@littlesteps.com',
            password_hash: dummyPasswordHash,
        },
        create: {
            id: DUMMY_USER_ID,
            email: 'test@littlesteps.com',
            password_hash: dummyPasswordHash,
        },
    });
    console.log('Seeding milestone definitions...');
    const definitions = [
        { code: 'FIRST_SMILE', title: 'First Smile', order: 10 },
        { code: 'FIRST_ROLLOVER', title: 'First Rollover', order: 20 },
        { code: 'FIRST_CRAWL', title: 'First Crawl', order: 30 },
        { code: 'FIRST_TOOTH', title: 'First Tooth', order: 40 },
        { code: 'FIRST_STEP', title: 'First Step', order: 50 },
        { code: 'FIRST_WORD', title: 'First Word', order: 60 },
        { code: 'FIRST_BIRTHDAY', title: 'First Birthday', order: 70 },
    ];
    for (const def of definitions) {
        await prisma.milestoneDefinition.upsert({
            where: {
                journey_type_code: {
                    journey_type: 'CHILD',
                    code: def.code,
                },
            },
            update: {
                default_title: def.title,
                sort_order: def.order,
            },
            create: {
                journey_type: 'CHILD',
                code: def.code,
                default_title: def.title,
                sort_order: def.order,
            },
        });
    }
    console.log('Seeding completed.');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map