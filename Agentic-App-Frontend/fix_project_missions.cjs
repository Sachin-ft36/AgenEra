const fs = require('fs');
const path = require('path');

const monthsDir = path.join(__dirname, 'public/curriculum/months');

function processFiles(dir) {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      processFiles(fullPath);
    } else if (fullPath.endsWith('.json') && file.startsWith('day')) {
      let data;
      try {
        const raw = fs.readFileSync(fullPath, 'utf8');
        data = JSON.parse(raw);
      } catch (e) {
        continue; // Not JSON or unreadable
      }

      if (data && data.missions) {
        let modified = false;

        data.missions = data.missions.map(m => {
          if (m.id === 'project_mission') {
            // Find the actual project details, which we mistakenly put in task 05
            const projectTask = m.tasks.find(t => t.id === "05") || m.tasks[4];
            
            if (projectTask) {
              m.tasks = [
                {
                  id: "01",
                  type: "doc", // or projectTask.type, but usually doc or project
                  title: "1️⃣ Project Brief",
                  time: projectTask.time || "1 hr",
                  content: projectTask.content,
                  projectName: projectTask.projectName
                },
                {
                  id: "02",
                  type: "workspace",
                  title: "2️⃣ Workspace",
                  time: "2 hr"
                }
              ];
              modified = true;
            }
          }
          return m;
        });

        if (modified) {
          fs.writeFileSync(fullPath, JSON.stringify(data, null, 2));
        }
      }
    }
  }
}

processFiles(monthsDir);
console.log("Fixed 'project_mission' across all day files to only have Project Brief and Workspace!");
