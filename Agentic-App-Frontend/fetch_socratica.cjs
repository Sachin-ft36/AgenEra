const https = require('https');
https.get('https://www.youtube.com/playlist?list=PLi01XoE8jYojRqM4qGBF1U90Ee1Ecb5tt', res => {
    let d = '';
    res.on('data', c => d += c);
    res.on('end', () => {
        const regex = /"videoId":"([a-zA-Z0-9_-]{11})"/g;
        const matches = [...new Set(Array.from(d.matchAll(regex), m => m[1]))];
        console.log("IDs:", matches.slice(0, 15));
    });
});
