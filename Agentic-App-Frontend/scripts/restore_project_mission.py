import json

# For Day 8
day8_project_mission = {
  "id": "project_mission",
  "title": "Core Project",
  "subtitle": "Developer Operations Toolkit",
  "icon": "project",
  "tasks": [
    {
      "id": "01",
      "type": "doc",
      "title": "1️⃣ Project Brief",
      "time": "2 hr",
      "content": "## 🚀 Core Project: Developer Operations Toolkit\n\nBuild a Developer Operations Toolkit containing four independent modules that perfectly combine Python scope, Hash Maps, SQL Window Functions, and cURL API requests.\n\n### 📋 Modules to Build\n1. **Python**: Session & Configuration Manager (Variable Scope & LEGB)\n2. **DSA**: Fast Student Record System (Hash Maps)\n3. **SQL**: Employee Performance Ranking System (Window Functions)\n4. **Linux**: API Testing Console (cURL)\n\nReview the instructions provided in your individual modules and implement them all together here in the workspace!",
      "projectName": "Developer Operations Toolkit",
      "projectDetails": {
        "title": "Developer Operations Toolkit",
        "difficulty": "Intermediate",
        "description": "Combine the concepts from Day 8 to build a toolkit for daily developer operations.",
        "time": "2 hr",
        "xp": "+200 XP",
        "concepts": [
          "Python Scope",
          "Hash Maps",
          "Window Functions",
          "cURL"
        ],
        "requirements": [
          "Complete all 4 modules",
          "Test everything locally"
        ],
        "bonus": [
          "Combine them into a single CLI tool"
        ],
        "expectedOutput": "All 4 modules working perfectly according to the specs."
      }
    },
    {
      "id": "02",
      "type": "workspace",
      "title": "2️⃣ Workspace",
      "time": "2 hr"
    }
  ]
}

# For Day 9
day9_project_mission = {
  "id": "project_mission",
  "title": "Core Project",
  "subtitle": "Four-Module Developer Challenge",
  "icon": "project",
  "tasks": [
    {
      "id": "01",
      "type": "doc",
      "title": "1️⃣ Project Brief",
      "time": "2 hr",
      "content": "## 🚀 Core Project: Four-Module Developer Challenge\n\nBuild four small real-world developer tools demonstrating today's exact topics: Python Slicing, Two Sum & HashMaps, PostgreSQL JSONB, and Git Merge/Rebase.\n\n### 📋 Modules to Build\n1. **Python**: Smart Text & Data Slicer\n2. **DSA**: Two Sum Interview Solver\n3. **SQL**: JSONB Student Profile Database\n4. **Git**: Git Workflow Simulator\n\nReview the instructions provided in your individual modules and implement them all together here in the workspace!",
      "projectName": "Four-Module Developer Challenge",
      "projectDetails": {
        "title": "Four-Module Developer Challenge",
        "difficulty": "Intermediate",
        "description": "Combine the concepts from Day 9 to build four independent developer tools.",
        "time": "2 hr",
        "xp": "+200 XP",
        "concepts": [
          "Python Slicing",
          "DSA Two Sum",
          "SQL JSONB",
          "Git Rebase"
        ],
        "requirements": [
          "Complete all 4 modules",
          "Answer all reflection questions"
        ],
        "bonus": [
          "Mastery challenges for each module"
        ],
        "expectedOutput": "All 4 modules completed and working."
      }
    },
    {
      "id": "02",
      "type": "workspace",
      "title": "2️⃣ Workspace",
      "time": "2 hr"
    }
  ]
}


def add_project_mission(filepath, mission_data):
    with open(filepath, "r", encoding="utf-8") as f:
        data = json.load(f)
    
    # Remove existing core_project_mission or project_mission if any
    data["missions"] = [m for m in data["missions"] if m["id"] not in ["core_project_mission", "project_mission"]]
    
    # Append the standard project_mission
    data["missions"].append(mission_data)
    
    with open(filepath, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)

add_project_mission(r"c:\Users\hp\Desktop\ai\Agentic-App-Frontend\public\curriculum\months\month01\week02\day008.json", day8_project_mission)
add_project_mission(r"c:\Users\hp\Desktop\ai\Agentic-App-Frontend\public\curriculum\months\month01\week02\day009.json", day9_project_mission)

print("Restored standard Project Brief + Workspace format for Day 8 and 9.")
