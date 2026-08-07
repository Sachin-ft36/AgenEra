const fs = require('fs');
const path = require('path');
const https = require('https');

const baseDir = 'c:/Users/hp/Desktop/ai/Agentic-App-Frontend/public/curriculum/months/month01';

const videos = [];

function findVideos(dirPath) {
    if (!fs.existsSync(dirPath)) return;
    for (const file of fs.readdirSync(dirPath)) {
        const fullPath = path.join(dirPath, file);
        if (fs.statSync(fullPath).isDirectory()) {
            findVideos(fullPath);
        } else if (file.endsWith('.json') && file.startsWith('day')) {
            const data = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
            if (data.missions) {
                data.missions.forEach(m => {
                    if (m.tasks) {
                        m.tasks.forEach(t => {
                            if (t.type === 'video' && t.videos) {
                                t.videos.forEach(v => {
                                    if (v.youtubeId) {
                                        videos.push({
                                            day: file,
                                            missionId: m.id,
                                            title: v.title,
                                            youtubeId: v.youtubeId
                                        });
                                    }
                                });
                            }
                        });
                    }
                });
            }
        }
    }
}

findVideos(baseDir);

console.log(`Found ${videos.length} videos. Checking links...`);

let brokenCount = 0;
let checkedCount = 0;

function checkVideo(v) {
    return new Promise((resolve) => {
        const url = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${v.youtubeId}&format=json`;
        https.get(url, (res) => {
            if (res.statusCode !== 200) {
                console.log(`❌ BROKEN (${res.statusCode}): Day ${v.day} | ${v.missionId} | ${v.title} | ID: ${v.youtubeId}`);
                brokenCount++;
            }
            res.resume(); // consume response data to free up memory
            resolve();
        }).on('error', (e) => {
            console.log(`❌ ERROR (${e.message}): Day ${v.day} | ${v.missionId} | ${v.title} | ID: ${v.youtubeId}`);
            brokenCount++;
            resolve();
        });
    });
}

async function run() {
    // Process in batches of 10 to avoid rate limits / socket exhaustion
    for (let i = 0; i < videos.length; i += 10) {
        const batch = videos.slice(i, i + 10);
        await Promise.all(batch.map(checkVideo));
        checkedCount += batch.length;
        process.stdout.write(`Checked ${checkedCount}/${videos.length}...\\r`);
    }
    console.log(`\\nFinished checking! Found ${brokenCount} broken videos.`);
}

run();
