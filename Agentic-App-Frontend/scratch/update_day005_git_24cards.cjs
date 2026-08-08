const fs = require('fs');

const git24Cards = [
  {
    id: 1,
    concept: "Git Branch - Definition",
    category: "Linux & Git (Day 005)",
    front: { 
      title: "What is a Git Branch?", 
      hint: "Independent line of development" 
    },
    back: { 
      definition: "An independent line of development where you can work on features or fixes without affecting main code.", 
      explanation: "Isolates code changes until they are tested and ready to merge into main.", 
      codeExample: "git branch" 
    }
  },
  {
    id: 2,
    concept: "Git Branch - Why Use Branches?",
    category: "Linux & Git (Day 005)",
    front: { 
      title: "Why Use Git Branches?", 
      hint: "Safe feature development and bug fixes" 
    },
    back: { 
      definition: "To build new features, fix bugs, and experiment safely without breaking the main codebase.", 
      explanation: "Separates main branch from feature development branches.", 
      codeExample: "main\n ├── feature-login\n ├── feature-dashboard\n └── bugfix-navbar" 
    }
  },
  {
    id: 3,
    concept: "Git Checkout - Switching Branches",
    category: "Linux & Git (Day 005)",
    front: { 
      title: "Switching to an Existing Branch", 
      hint: "git checkout branch-name" 
    },
    back: { 
      definition: "git checkout branch-name", 
      explanation: "Switches working directory to the specified existing branch.", 
      codeExample: "git checkout main" 
    }
  },
  {
    id: 4,
    concept: "Git Checkout - Specific Branch Example",
    category: "Linux & Git (Day 005)",
    front: { 
      title: "Switching to feature-login Branch", 
      hint: "git checkout feature-login" 
    },
    back: { 
      definition: "git checkout feature-login", 
      explanation: "Switches HEAD to feature-login; working directory now reflects feature-login branch state.", 
      codeExample: "git checkout feature-login" 
    }
  },
  {
    id: 5,
    concept: "Git Branch - Listing Branches",
    category: "Linux & Git (Day 005)",
    front: { 
      title: "Viewing All Local Branches", 
      hint: "git branch command" 
    },
    back: { 
      definition: "git branch", 
      explanation: "Lists all local branches in current repository. The asterisk (*) marks active branch.", 
      codeExample: "git branch\n* feature-login\n  main" 
    }
  },
  {
    id: 6,
    concept: "Git Branch - Active Branch Asterisk (*)",
    category: "Linux & Git (Day 005)",
    front: { 
      title: "Meaning of * in git branch Output", 
      hint: "Active branch indicator" 
    },
    back: { 
      definition: "The asterisk (*) indicates the currently active branch.", 
      explanation: "Shows which branch HEAD is currently pointing to in your workspace.", 
      codeExample: "* feature-auth\n  main" 
    }
  },
  {
    id: 7,
    concept: "Git Branch - Creating Branch Without Switching",
    category: "Linux & Git (Day 005)",
    front: { 
      title: "Creating a New Branch Only", 
      hint: "git branch <new_branch>" 
    },
    back: { 
      definition: "git branch feature-login", 
      explanation: "Creates the new branch, but working directory remains on current branch until checked out.", 
      codeExample: "git branch feature-login" 
    }
  },
  {
    id: 8,
    concept: "Git Checkout - Create and Switch (-b)",
    category: "Linux & Git (Day 005)",
    front: { 
      title: "Create & Switch Branch in One Command", 
      hint: "git checkout -b <branch>" 
    },
    back: { 
      definition: "git checkout -b feature-login", 
      explanation: "The -b flag creates the branch and immediately checks it out in one step.", 
      codeExample: "git checkout -b feature-login" 
    }
  },
  {
    id: 9,
    concept: "Git Checkout -b Equivalent Commands",
    category: "Linux & Git (Day 005)",
    front: { 
      title: "Internal Mechanics of git checkout -b", 
      hint: "git branch + git checkout" 
    },
    back: { 
      definition: "git branch feature-auth followed by git checkout feature-auth.", 
      explanation: "Creates the branch first, then switches HEAD to it.", 
      codeExample: "git branch feature-auth\ngit checkout feature-auth" 
    }
  },
  {
    id: 10,
    concept: "Git Switch - Dedicated Branch Switcher",
    category: "Linux & Git (Day 005)",
    front: { 
      title: "Purpose of git switch Command", 
      hint: "Modern Git 2.23+ replacement" 
    },
    back: { 
      definition: "To switch between Git branches using dedicated modern syntax.", 
      explanation: "Modern alternative introduced in Git 2.23 specifically for branch switching.", 
      codeExample: "git switch main" 
    }
  },
  {
    id: 11,
    concept: "Git Switch - Switching to main",
    category: "Linux & Git (Day 005)",
    front: { 
      title: "Switching to main with Modern Syntax", 
      hint: "git switch main" 
    },
    back: { 
      definition: "git switch main", 
      explanation: "Clean modern replacement for git checkout main.", 
      codeExample: "git switch main" 
    }
  },
  {
    id: 12,
    concept: "Git Switch - Create and Switch (-c)",
    category: "Linux & Git (Day 005)",
    front: { 
      title: "Create & Switch Branch with git switch", 
      hint: "git switch -c <branch>" 
    },
    back: { 
      definition: "git switch -c feature-payment", 
      explanation: "The -c flag (create) works like -b in git checkout.", 
      codeExample: "git switch -c feature-payment" 
    }
  },
  {
    id: 13,
    concept: "Git Checkout vs Git Switch Difference",
    category: "Linux & Git (Day 005)",
    front: { 
      title: "Key Difference: checkout vs switch", 
      hint: "Dedicated switching vs multi-purpose command" 
    },
    back: { 
      definition: "git switch is exclusively for branch switching; git checkout also restores files.", 
      explanation: "git switch was created to prevent accidental file restoration when switching branches.", 
      codeExample: "# git switch main vs git checkout main" 
    }
  },
  {
    id: 14,
    concept: "Git Switch from main to feature-login",
    category: "Linux & Git (Day 005)",
    front: { 
      title: "Switching from main to Feature Branch", 
      hint: "git checkout feature-login or git switch feature-login" 
    },
    back: { 
      definition: "git checkout feature-login  OR  git switch feature-login", 
      explanation: "Both traditional and modern commands move working directory to feature-login.", 
      codeExample: "git checkout feature-login\ngit switch feature-login" 
    }
  },
  {
    id: 15,
    concept: "Git Switch Back to main",
    category: "Linux & Git (Day 005)",
    front: { 
      title: "Returning to main Branch", 
      hint: "git checkout main or git switch main" 
    },
    back: { 
      definition: "git checkout main  OR  git switch main", 
      explanation: "Restores main branch state in working directory.", 
      codeExample: "git checkout main\ngit switch main" 
    }
  },
  {
    id: 16,
    concept: "Git Branch Verification",
    category: "Linux & Git (Day 005)",
    front: { 
      title: "Verifying Active Branch After Switching", 
      hint: "git branch output check" 
    },
    back: { 
      definition: "Run git branch and confirm the asterisk (*) is next to the target branch.", 
      explanation: "Output shows * feature-login when active.", 
      codeExample: "git branch\n  main\n* feature-login" 
    }
  },
  {
    id: 17,
    concept: "Git Branch - Isolated Feature Development",
    category: "Linux & Git (Day 005)",
    front: { 
      title: "Developing Login Without Affecting main", 
      hint: "git checkout -b feature-login" 
    },
    back: { 
      definition: "git checkout -b feature-login", 
      explanation: "Creates and checks out feature-login branch, isolating edits from main.", 
      codeExample: "git checkout -b feature-login" 
    }
  },
  {
    id: 18,
    concept: "Git Feature Branch Workflow",
    category: "Linux & Git (Day 005)",
    front: { 
      title: "Common Feature Development Workflow", 
      hint: "Pull -> Branch -> Code -> Commit -> Switch -> Merge" 
    },
    back: { 
      definition: "Pull latest code -> Create feature branch -> Code -> Commit -> Switch to main -> Merge branch.", 
      explanation: "Ensures main branch remains stable while features are developed in isolation.", 
      codeExample: "1. git pull\n2. git checkout -b feature\n3. code & commit\n4. git switch main\n5. git merge feature" 
    }
  },
  {
    id: 19,
    concept: "Git Real-World Branch Commit Pattern",
    category: "Linux & Git (Day 005)",
    front: { 
      title: "Feature Branch Creation and Commit Workflow", 
      hint: "git checkout -b -> add -> commit" 
    },
    back: { 
      definition: "git checkout -b feature-profile -> git add . -> git commit -m \"Add profile page\"", 
      explanation: "Standard workflow pattern highlighted in Day 005.", 
      codeExample: "git checkout -b feature-profile\ngit add .\ngit commit -m \"Add profile page\"" 
    }
  },
  {
    id: 20,
    concept: "Git Branch Inspection",
    category: "Linux & Git (Day 005)",
    front: { 
      title: "Inspecting All Repository Branches", 
      hint: "git branch output" 
    },
    back: { 
      definition: "git branch", 
      explanation: "Displays all local branch names.", 
      codeExample: "git branch\n* feature-login\n  main" 
    }
  },
  {
    id: 21,
    concept: "Git Checkout -b feature-dashboard Explanation",
    category: "Linux & Git (Day 005)",
    front: { 
      title: "What git checkout -b feature-dashboard Does", 
      hint: "Creates branch and switches" 
    },
    back: { 
      definition: "1. Creates a new branch named feature-dashboard. 2. Switches to that branch automatically.", 
      explanation: "Combines branch creation and checkout in one step.", 
      codeExample: "git checkout -b feature-dashboard" 
    }
  },
  {
    id: 22,
    concept: "Git Switch -c Equivalent",
    category: "Linux & Git (Day 005)",
    front: { 
      title: "Modern Syntax for git checkout -b feature-dashboard", 
      hint: "git switch -c feature-dashboard" 
    },
    back: { 
      definition: "git switch -c feature-dashboard", 
      explanation: "The -c flag (create) replicates the -b flag of checkout.", 
      codeExample: "git switch -c feature-dashboard" 
    }
  },
  {
    id: 23,
    concept: "Git Branch Workflow Simulation Name",
    category: "Linux & Git (Day 005)",
    front: { 
      title: "Day 005 Repository Name", 
      hint: "student-management" 
    },
    back: { 
      definition: "student-management", 
      explanation: "Repository name used for practicing complete branch creation, switching, and commits.", 
      codeExample: "student-management" 
    }
  },
  {
    id: 24,
    concept: "Git Day 005 Complete Branch Workflow",
    category: "Linux & Git (Day 005)",
    front: { 
      title: "Day 005 Complete Git Branch Workflow", 
      hint: "Complete 10-step Git simulation process" 
    },
    back: { 
      definition: "1. init 2. main 3. checkout -b login 4. add login.py 5. commit 6. checkout -b dashboard 7. add dashboard.py 8. commit 9. switch main 10. git branch", 
      explanation: "Uses git init, git checkout, git branch, git add, git commit, and git switch.", 
      codeExample: "1. git init\n2. git branch -M main\n3. git checkout -b feature-login\n4. git add login.py && git commit\n5. git checkout -b feature-dashboard\n6. git add dashboard.py && git commit\n7. git switch main\n8. git branch" 
    }
  }
];

let code = fs.readFileSync('src/components/learning/workspaces/FlashcardWorkspace.tsx', 'utf8');

const gitRegex = /("day005":[\s\S]*?"linux_mission":\s*)\[[\s\S]*?\](\s*,\s*"ai_mission")/m;
const newGitStr = `$1${JSON.stringify(git24Cards, null, 8)}$2`;

code = code.replace(gitRegex, newGitStr);
fs.writeFileSync('src/components/learning/workspaces/FlashcardWorkspace.tsx', code, 'utf8');
console.log('✅ Successfully replaced Day 005 Git flashcards with 24 code-focused English cards!');
