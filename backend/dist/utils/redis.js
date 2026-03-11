"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRedis = getRedis;
exports.cacheGet = cacheGet;
exports.cacheSet = cacheSet;
exports.cacheDel = cacheDel;
exports.cacheClearPattern = cacheClearPattern;
const ioredis_1 = __importDefault(require("ioredis"));
let redis = null;
function getRedis() {
    if (!process.env.REDIS_URL)
        return null;
    if (!redis) {
        redis = new ioredis_1.default(process.env.REDIS_URL, {
            maxRetriesPerRequest: 3,
            lazyConnect: true,
        });
        redis.on('error', (err) => {
            console.warn('[Redis] Connection error:', err.message);
        });
    }
    return redis;
}
async function cacheGet(key) {
    const client = getRedis();
    if (!client)
        return null;
    try {
        return await client.get(key);
    }
    catch {
        return null;
    }
}
async function cacheSet(key, value, ttlSeconds = 60) {
    const client = getRedis();
    if (!client)
        return;
    try {
        await client.set(key, value, 'EX', ttlSeconds);
    }
    catch {
        // silently fail if Redis is down
    }
}
async function cacheDel(key) {
    const client = getRedis();
    if (!client)
        return;
    try {
        await client.del(key);
    }
    catch {
        // silently fail
    }
}
async function cacheClearPattern(pattern) {
    const client = getRedis();
    if (!client)
        return;
    try {
        const keys = await client.keys(pattern);
        if (keys.length)
            await client.del(...keys);
    }
    catch {
        // silently fail
    }
}
//# sourceMappingURL=redis.js.map