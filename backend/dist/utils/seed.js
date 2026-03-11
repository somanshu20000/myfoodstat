"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// backend/src/utils/seed.ts
// Run: npm run seed
require("dotenv/config");
const client_1 = require("@prisma/client");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
const VENDORS = [
    { name: 'Sharma Chaat Corner', address: 'Connaught Place, Block A', city: 'Delhi', latitude: 28.6315, longitude: 77.2167, foodType: 'Street Food', transparencyScore: 82, isVerified: true, phone: '+91-11-23456789', operatingHours: '11:00 AM – 9:00 PM' },
    { name: 'Dilli Darbar Biryani', address: 'Chandni Chowk, Khari Baoli', city: 'Delhi', latitude: 28.6506, longitude: 77.2334, foodType: 'Mughlai', transparencyScore: 55, isVerified: false, phone: '+91-11-22334455', operatingHours: '12:00 PM – 11:00 PM' },
    { name: 'Mumbai Pav Bhaji House', address: 'Juhu Beach Road, Near Raju Store', city: 'Mumbai', latitude: 19.1075, longitude: 72.8263, foodType: 'Street Food', transparencyScore: 71, isVerified: true, phone: '+91-22-26789012', operatingHours: '10:00 AM – 10:00 PM' },
    { name: 'Vada Pav Wala Ghatkopar', address: 'Ghatkopar Station East', city: 'Mumbai', latitude: 19.0868, longitude: 72.9083, foodType: 'Street Food', transparencyScore: 38, isVerified: false, operatingHours: '7:00 AM – 8:00 PM' },
    { name: 'Bengaluru Dose Point', address: 'Indiranagar 100ft Road, Near Metro', city: 'Bengaluru', latitude: 12.9784, longitude: 77.6408, foodType: 'South Indian', transparencyScore: 91, isVerified: true, phone: '+91-80-41234567', operatingHours: '7:00 AM – 11:00 PM' },
    { name: 'Hyderabad Dum House', address: 'Banjara Hills Road No. 10', city: 'Hyderabad', latitude: 17.4126, longitude: 78.4484, foodType: 'Hyderabadi', transparencyScore: 67, isVerified: false, phone: '+91-40-23456789', operatingHours: '11:00 AM – 11:00 PM' },
    { name: 'Paradise Biryani Hyderabad', address: 'MG Road, Secunderabad', city: 'Hyderabad', latitude: 17.4399, longitude: 78.4983, foodType: 'Hyderabadi', transparencyScore: 88, isVerified: true, phone: '+91-40-27831234', operatingHours: '11:30 AM – 10:30 PM' },
    { name: 'Kolkata Kathi Roll Wala', address: 'Park Street, Near Oxford Bookstore', city: 'Kolkata', latitude: 22.5502, longitude: 88.3525, foodType: 'Street Food', transparencyScore: 78, isVerified: true, phone: '+91-33-22123456', operatingHours: '12:00 PM – 11:00 PM' },
    { name: 'Dacres Lane Chaat Stall', address: 'Dacres Lane, Dalhousie', city: 'Kolkata', latitude: 22.5681, longitude: 88.3468, foodType: 'Street Food', transparencyScore: 45, isVerified: false, operatingHours: '10:00 AM – 8:00 PM' },
];
const DISHES = {
    'Sharma Chaat Corner': [
        { name: 'Pani Puri', calories: 180, protein: 4, carbs: 32, fat: 4, fiber: 3, ingredients: ['semolina', 'chickpeas', 'tamarind', 'mint', 'black salt', 'spices'], price: 40 },
        { name: 'Aloo Tikki Chaat', calories: 290, protein: 7, carbs: 42, fat: 10, ingredients: ['potato', 'peas', 'chaat masala', 'yogurt', 'tamarind chutney', 'oil'], price: 80 },
        { name: 'Dahi Bhalla', calories: 220, protein: 9, carbs: 35, fat: 6, fiber: 4, ingredients: ['urad dal', 'yogurt', 'tamarind', 'cumin', 'red chilli', 'chaat masala'], price: 70 },
    ],
    'Dilli Darbar Biryani': [
        { name: 'Chicken Biryani', calories: 480, protein: 28, carbs: 55, fat: 16, ingredients: ['basmati rice', 'chicken', 'onions', 'ghee', 'saffron', 'yogurt', 'spices'], price: 220 },
        { name: 'Mutton Seekh Kebab', calories: 320, protein: 26, carbs: 8, fat: 20, ingredients: ['mutton mince', 'onion', 'ginger', 'garlic', 'green chilli', 'charcoal'], price: 180 },
    ],
    'Mumbai Pav Bhaji House': [
        { name: 'Pav Bhaji', calories: 390, protein: 10, carbs: 52, fat: 16, fiber: 5, ingredients: ['potato', 'cauliflower', 'peas', 'tomato', 'butter', 'pav bhaji masala', 'pav'], price: 120 },
        { name: 'Cheese Pav Bhaji', calories: 480, protein: 16, carbs: 54, fat: 22, ingredients: ['potato', 'tomato', 'butter', 'processed cheese', 'pav bhaji masala', 'pav'], price: 160 },
        { name: 'Misal Pav', calories: 330, protein: 13, carbs: 48, fat: 9, fiber: 6, ingredients: ['moth beans', 'farsan', 'onion', 'lemon', 'pav', 'spices'], price: 90 },
    ],
    'Bengaluru Dose Point': [
        { name: 'Masala Dosa', calories: 206, protein: 5, carbs: 32, fat: 7, fiber: 2, ingredients: ['rice', 'urad dal', 'fenugreek', 'potato', 'mustard seeds', 'curry leaves'], price: 80 },
        { name: 'Rava Idli', calories: 148, protein: 4, carbs: 24, fat: 4, ingredients: ['rava', 'curd', 'cashews', 'mustard seeds', 'coriander', 'ghee'], price: 60 },
        { name: 'Filter Coffee', calories: 45, protein: 2, carbs: 6, fat: 2, ingredients: ['coffee powder', 'chicory', 'whole milk'], price: 25 },
    ],
    'Hyderabad Dum House': [
        { name: 'Veg Biryani', calories: 380, protein: 9, carbs: 60, fat: 12, ingredients: ['basmati rice', 'mixed vegetables', 'saffron', 'ghee', 'fried onions', 'spices'], price: 160 },
    ],
    'Paradise Biryani Hyderabad': [
        { name: 'Dum Chicken Biryani', calories: 510, protein: 32, carbs: 58, fat: 18, ingredients: ['basmati rice', 'chicken', 'saffron', 'rose water', 'ghee', 'onions', 'yogurt'], price: 280 },
        { name: 'Hyderabadi Haleem', calories: 350, protein: 24, carbs: 30, fat: 14, fiber: 4, ingredients: ['mutton', 'broken wheat', 'chana dal', 'masoor dal', 'ghee', 'spices'], price: 180 },
    ],
    'Kolkata Kathi Roll Wala': [
        { name: 'Egg Chicken Roll', calories: 420, protein: 22, carbs: 45, fat: 16, ingredients: ['paratha', 'egg', 'chicken', 'onion', 'green chilli', 'chaat masala', 'coriander'], price: 120 },
        { name: 'Paneer Kathi Roll', calories: 380, protein: 15, carbs: 44, fat: 17, ingredients: ['paratha', 'paneer', 'capsicum', 'onion', 'tikka masala', 'yogurt'], price: 100 },
    ],
};
const TEST_TYPES = ['Adulteration Check', 'Color Test', 'Starch Test', 'Microbial Test', 'pH Test', 'Fat Estimation'];
async function seed() {
    console.log('\n🌱  Seeding MyFoodStat...\n');
    const adminHash = await bcryptjs_1.default.hash('admin123', 12);
    const testHash = await bcryptjs_1.default.hash('test123', 12);
    const vendorHash = await bcryptjs_1.default.hash('vendor123', 12);
    const admin = await prisma.user.upsert({ where: { email: 'admin@myfoodstat.in' }, update: {}, create: { email: 'admin@myfoodstat.in', username: 'admin', passwordHash: adminHash, role: 'ADMIN' } });
    const tester = await prisma.user.upsert({ where: { email: 'tester@myfoodstat.in' }, update: {}, create: { email: 'tester@myfoodstat.in', username: 'foodie_tester', passwordHash: testHash, role: 'USER' } });
    await prisma.user.upsert({ where: { email: 'vendor@myfoodstat.in' }, update: {}, create: { email: 'vendor@myfoodstat.in', username: 'vendor_manager', passwordHash: vendorHash, role: 'VENDOR' } });
    console.log('✅  Users (admin / tester / vendor)');
    for (const vd of VENDORS) {
        let vendor = await prisma.vendor.findFirst({ where: { name: vd.name } });
        if (!vendor)
            vendor = await prisma.vendor.create({ data: { ...vd, createdById: admin.id } });
        console.log(`  → ${vendor.name} [${vendor.city}]`);
        for (const dd of DISHES[vendor.name] ?? []) {
            let dish = await prisma.dish.findFirst({ where: { vendorId: vendor.id, name: dd.name } });
            if (!dish)
                dish = await prisma.dish.create({ data: { ...dd, vendorId: vendor.id } });
            const existingTests = await prisma.foodTest.count({ where: { dishId: dish.id } });
            if (existingTests === 0) {
                const n = 2 + Math.floor(Math.random() * 2);
                for (let i = 0; i < n; i++) {
                    const testType = TEST_TYPES[Math.floor(Math.random() * TEST_TYPES.length)];
                    const pass = Math.random() < vendor.transparencyScore / 100;
                    await prisma.foodTest.create({
                        data: {
                            dishId: dish.id, testType, result: pass ? 'PASS' : 'FAIL', userId: tester.id,
                            notes: pass ? `${testType}: no anomalies detected. Within safe limits.` : `${testType}: irregularities flagged. Follow-up needed.`,
                        },
                    });
                }
            }
        }
        const existingReports = await prisma.report.count({ where: { vendorId: vendor.id } });
        if (existingReports === 0) {
            const rating = Math.max(1, Math.min(5, Math.round(vendor.transparencyScore / 20)));
            await prisma.report.create({
                data: {
                    vendorId: vendor.id,
                    description: rating >= 4 ? 'Consistently good quality, fresh ingredients, clean setup.' : rating >= 3 ? 'Decent food but hygiene could improve.' : 'Quality concerns — colour additives suspected. Recommend testing.',
                    rating, userId: tester.id,
                },
            });
        }
        const existingObs = await prisma.observation.count({ where: { vendorId: vendor.id } });
        if (existingObs === 0) {
            await prisma.observation.create({
                data: {
                    vendorId: vendor.id, userId: tester.id,
                    message: vendor.isVerified ? 'MFS team verified. Hygiene certification confirmed.' : 'Pending verification. Transparency score based on community tests.',
                },
            });
        }
    }
    // Recalculate transparency scores from actual test data
    const all = await prisma.vendor.findMany();
    for (const v of all) {
        const tests = await prisma.foodTest.findMany({ where: { dish: { vendorId: v.id } } });
        if (tests.length > 0) {
            const passed = tests.filter((t) => t.result === 'PASS').length;
            await prisma.vendor.update({ where: { id: v.id }, data: { transparencyScore: parseFloat(((passed / tests.length) * 100).toFixed(2)) } });
        }
    }
    console.log('\n✅  Scores recalculated');
    console.log('\n──────────────────────────────────────────');
    console.log('🎉  Done!\n');
    console.log('  admin@myfoodstat.in   → admin123');
    console.log('  tester@myfoodstat.in  → test123');
    console.log('  vendor@myfoodstat.in  → vendor123');
    console.log('──────────────────────────────────────────\n');
}
seed().catch((e) => { console.error('❌ Seed failed:', e); process.exit(1); }).finally(() => prisma.$disconnect());
//# sourceMappingURL=seed.js.map