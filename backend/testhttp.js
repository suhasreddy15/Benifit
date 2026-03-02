import http from 'http';

const loginData = JSON.stringify({ email: 'client@example.com', password: 'password123' }); // Try to login as client, or change email if you know the client email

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
            return;
        }

        // Now request my-active
        const reqActive = http.request({
            hostname: 'localhost',
            port: 5000,
            path: '/api/projects/my-active',
            method: 'GET',
            headers: { 'Authorization': 'Bearer ' + token }
        }, res2 => {
            let body2 = '';
            res2.on('data', d => body2 += d);
            res2.on('end', () => console.log('MY ACTIVE RESPONSE:', res2.statusCode, body2));
        });
        reqActive.end();
    });
});
reqLogin.write(loginData);
reqLogin.end();
