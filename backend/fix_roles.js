import mongoose from 'mongoose';
import dotenv from 'dotenv';
import FreelancerApplication from './models/FreelancerApplication.js';
import User from './models/User.js';

dotenv.config();

const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/benifit';

mongoose.connect(uri).then(async () => {
    try {
        const apps = await FreelancerApplication.find({ status: 'approved' });
        console.log(`Found ${apps.length} approved applications.`);

        let fixed = 0;
        for (const app of apps) {
            const result = await User.updateOne({ email: app.email, role: { $ne: 'admin' } }, { $set: { role: 'freelancer' } });
            if (result.matchedCount > 0 && result.modifiedCount > 0) {
                console.log(`Updated role to freelancer for ${app.email}`);
                fixed++;
            }
        }

        console.log(`Fixed ${fixed} users.`);
    } catch (e) {
        console.error(e);
    } finally {
        process.exit(0);
    }
});
