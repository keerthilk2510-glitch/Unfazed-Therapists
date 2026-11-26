require('dotenv').config();
const connectDB = require('./config/db');
const Therapist = require('./models/Therapist');
const SubscriptionTierConfig = require('./models/SubscriptionTierConfig');
const Client = require('./models/Client');
const bcrypt = require('bcryptjs');

(async () => {
  await connectDB();
  await Promise.all([Therapist.deleteMany({}), Client.deleteMany({}), SubscriptionTierConfig.deleteMany({})]);
  await SubscriptionTierConfig.create([
    { tier: 'starter', priceMonthly: 0, features: { activeClientCap: 10, noteTemplates: ['freeform'], analyticsDepth: 'basic', customBranding: false, maxPackages: 1 } },
    { tier: 'pro', priceMonthly: 999, features: { activeClientCap: 100, noteTemplates: ['freeform','soap','dap'], analyticsDepth: 'advanced', customBranding: true, maxPackages: 10 } },
  ]);
  const hash = await bcrypt.hash('password123', 10);
  const t = await Therapist.create({ email: 'dr.sharma@unfazed.in', passwordHash: hash, name: 'Dr. Ananya Sharma', slug: 'dr-sharma', bio: 'Clinical psychologist helping clients break unhelpful patterns.', specializations: ['Anxiety','Relationships'], languages: ['English','Hindi'] });
  await Client.create({ therapist: t._id, name: 'Rahul Verma', email: 'rahul@example.com', status: 'active', tags: ['anxiety'] });
  console.log('Seed complete. Login: dr.sharma@unfazed.in / password123 - seed.js:18');
  process.exit(0);
})();

