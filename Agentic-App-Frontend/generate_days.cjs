const fs = require('fs');
const path = require('path');

const month1Path = path.join(__dirname, 'public/curriculum/months/month1.json');
const videosPath = path.join(__dirname, 'public/resources/python/videos.json');
const daysDir = path.join(__dirname, 'public/curriculum/days');

if (!fs.existsSync(daysDir)) {
  fs.mkdirSync(daysDir, { recursive: true });
}

const month1 = JSON.parse(fs.readFileSync(month1Path, 'utf8'));
const videosDB = JSON.parse(fs.readFileSync(videosPath, 'utf8')).videos;
const videoList = Object.values(videosDB);

month1.weeks.forEach(week => {
  week.days.forEach(day => {
    let matchedVideos = [];
    
    if (day.subjects && day.subjects.python) {
      day.subjects.python.forEach(topic => {
         const lowerTopic = topic.toLowerCase();
         const stopWords = ['and', 'with', 'the', 'in', 'of', 'python', 'module', 'basics', 'advanced'];
         const words = lowerTopic.split(/[\s,&]+/).filter(w => w.trim() !== '' && !stopWords.includes(w));
         
         const matched = videoList.filter(v => {
            const vTitle = v.title.toLowerCase();
            const vId = v.id.toLowerCase();
            
            if (words.length > 0) {
              // We require EVERY significant word from the topic to be in the title or ID
              return words.every(w => vTitle.includes(w) || vId.includes(w));
            } else {
               return vTitle.includes(lowerTopic) || vId.includes(lowerTopic);
            }
         });
         matchedVideos = [...matchedVideos, ...matched.map(m => m.id)];
      });
    }
    
    // Deduplicate
    matchedVideos = [...new Set(matchedVideos)];
    
    // If it's day001, we want to hardcode to make sure it matches what we discussed earlier
    if (day.id === 'day001') {
       matchedVideos = ['python_strings', 'python_integers_floats'];
    }
    if (day.id === 'day002') {
       matchedVideos = ['python_lists_tuples_sets', 'python_dictionaries'];
    }

    const dayJson = {
      day: day.id.replace('day', ''),
      title: day.title,
      subjects: {
        python: {
          videos: matchedVideos,
          docs: [],
          practice: [],
          starterCode: `python_${day.id}`,
          mentor: `python_${day.id}`
        }
      }
    };
    
    fs.writeFileSync(path.join(daysDir, `${day.id}.json`), JSON.stringify(dayJson, null, 2));
    console.log(`Created ${day.id}.json with ${matchedVideos.length} videos`);
  });
});
