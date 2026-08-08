const fs = require('fs');

let code = fs.readFileSync('src/components/learning/workspaces/FlashcardWorkspace.tsx', 'utf8');

// Find day005 linux_mission array block and duplicate it for git_ai_mission as well
const linuxMatch = code.match(/("day005":[\s\S]*?"linux_mission":\s*(\[[\s\S]*?\])\s*,\s*"ai_mission")/m);

if (linuxMatch) {
  const linuxArrayStr = linuxMatch[2];
  const replaceStr = `"day005": {\n        "python_mission": ` + 
                     code.match(/"day005":\s*\{\s*"python_mission":\s*(\[[\s\S]*?\])\s*,\s*"dsa_mission"/)[1] +
                     `,\n        "dsa_mission": ` +
                     code.match(/"day005":[\s\S]*?"dsa_mission":\s*(\[[\s\S]*?\])\s*,\s*"sql_mission"/)[1] +
                     `,\n        "sql_mission": ` +
                     code.match(/"day005":[\s\S]*?"sql_mission":\s*(\[[\s\S]*?\])\s*,\s*"linux_mission"/)[1] +
                     `,\n        "linux_mission": ${linuxArrayStr}` +
                     `,\n        "git_ai_mission": ${linuxArrayStr}` +
                     `,\n        "ai_mission": ${linuxArrayStr}`;

  const fullDay005Regex = /"day005":\s*\{[\s\S]*?\n    \},/m;
  if (code.match(fullDay005Regex)) {
    code = code.replace(fullDay005Regex, `${replaceStr}\n    },`);
    fs.writeFileSync('src/components/learning/workspaces/FlashcardWorkspace.tsx', code, 'utf8');
    console.log('✅ Successfully updated Day 005 git_ai_mission & linux_mission keys!');
  }
}
