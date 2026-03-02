import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Project from './models/Project.js';
import User from './models/User.js';
import http from 'http';

dotenv.config();
const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/benifit';

mongoose.connect(uri).then(async () => {
    try {
        const user = await User.findOne({ role: 'freelancer' });
        if (!user) { console.log('No user'); return; }

        console.log(`Testing with user ${user.email}`);

        const loginData = JSON.stringify({ email: user.email, password: 'password123' });
        const reqLogin = http.request({
            hostname: 'localhost',
            port: 5000,
            path: '/api/auth/login',
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(loginData) }
        }, res => {
            let body = '';
            res.on('data', d => body += d);
            res.on('end', () => {
                const data = JSON.parse(body);
                const token = data.token;
                if (!token) {
                    console.log("LOGIN FAILED:", body);
                    process.exit(1);
                }

                const reqActive = http.request({
                    hostname: 'localhost',
                    port: 5000,
                    path: '/api/projects/my-active',
                    method: 'GET',
                    headers: { 'Authorization': 'Bearer ' + token }
                }, res2 => {
                    let body2 = '';
                    res2.on('data', d => body2 += d);
                    res2.on('end', () => {
                        console.log('MY ACTIVE RESPONSE:', res2.statusCode, body2);
                        process.exit(0);
                    });
                });
                reqActive.end();
            });
        });
        reqLogin.write(loginData);
        reqLogin.end();

    } catch (e) {
        console.error(e);
        process.exit(1);
    }
});
