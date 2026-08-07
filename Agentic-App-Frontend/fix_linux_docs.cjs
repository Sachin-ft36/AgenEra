const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'public/curriculum/months/month01/week01/day001.json');
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const linuxMission = data.missions.find(m => m.id === 'linux_mission');

if (linuxMission) {
  const t2 = {
    id: "02",
    type: "doc",
    title: "2️⃣ Official Documentation",
    time: "25:00",
    provider: "Ubuntu",
    content: `## 📘 Reading 1: What is Linux?
⏱ **5 mins**

**What is Linux?**
Linux is an open-source operating system (like Windows or macOS). It directly manages a system's hardware and resources. It powers most of the internet—from web servers to Android phones.

**Why developers prefer Linux:**
- **Control & Power:** You have complete control over your system.
- **Speed & Efficiency:** It's incredibly fast and lightweight.
- **Open Source:** It's free and backed by a massive community.

**Linux vs Windows:**
While Windows relies heavily on a Graphical User Interface (GUI) where you point and click, Linux is often managed entirely through a text-based interface.

**What is a Terminal?**
The Terminal (or Command Line) is a text-based interface used to control the computer. Instead of clicking icons, you type commands to tell the computer what to do.

---

## 📘 Reading 2: File System Basics
⏱ **5 mins**

The Linux file system is organized like an upside-down tree.

- **Root Directory (\`/\`)**: The absolute top level of the file system. Everything stems from here.
- **Home Directory (\`~\`)**: Your personal space where your files (Desktop, Downloads) live.
- **Files & Folders (Directories)**: Just like in Windows, data is stored in files, which are organized in folders.

**Paths:**
- **Absolute Path:** The full address starting from the root (e.g., \`/home/user/projects/app.py\`).
- **Relative Path:** The address starting from where you currently are (e.g., \`projects/app.py\`).

---

## 📘 Reading 3: Basic Commands
⏱ **10 mins**

These are the essential commands you will use every day.

\`\`\`bash
# 1. Print Working Directory (Where am I?)
pwd

# 2. List (What files/folders are here?)
ls

# 3. Change Directory (Move to a folder)
cd Documents

# 4. Make Directory (Create a new folder)
mkdir my_project

# 5. Touch (Create a new empty file)
touch index.html

# 6. Clear (Clean up the terminal screen)
clear
\`\`\`

---

## 📘 Reading 4: Terminal Best Practices
⏱ **5 mins**

Typing commands manually can be slow. Real engineers use shortcuts!

- **Auto Completion (TAB):** Start typing a file or folder name and press \`TAB\`. The terminal will auto-complete it for you!
- **Command History:** Press the **Up Arrow** key to bring up previously typed commands so you don't have to retype them.
- **Why Terminal is Faster:** Once you build muscle memory, creating folders, moving files, and running code via the terminal takes a fraction of a second compared to clicking through menus.

---

### ✅ Completion Checklist

\`\`\`text
□ Read Linux Introduction
□ Understood Linux File System
□ Learned pwd, ls, cd
□ Learned mkdir, touch, clear
□ Tried using the TAB key
\`\`\``
  };

  linuxMission.tasks[1] = t2;

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  console.log("Linux Docs updated successfully with detailed content!");
} else {
  console.log("Linux Mission not found!");
}
