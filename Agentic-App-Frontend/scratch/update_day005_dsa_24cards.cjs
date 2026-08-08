const fs = require('fs');

const dsa24Cards = [
  {
    id: 1,
    concept: "LC 217 - Problem Statement",
    category: "DSA Mission (Day 005)",
    front: { 
      title: "Goal of Contains Duplicate", 
      hint: "Determining if any value appears more than once" 
    },
    back: { 
      definition: "Check if any value appears at least twice in the array.", 
      explanation: "Returns True if a duplicate exists; otherwise returns False.", 
      codeExample: "nums = [1, 2, 3, 1]\n# Output: True (1 is repeated)" 
    }
  },
  {
    id: 2,
    concept: "LC 217 - All Distinct Elements",
    category: "DSA Mission (Day 005)",
    front: { 
      title: "Output when No Duplicates Exist", 
      hint: "Return value for unique array" 
    },
    back: { 
      definition: "False", 
      explanation: "Returns False because every element appears exactly once.", 
      codeExample: "nums = [1, 2, 3, 4]\n# Output: False" 
    }
  },
  {
    id: 3,
    concept: "DSA Brute Force - Nested Loop",
    category: "DSA Mission (Day 005)",
    front: { 
      title: "Brute Force Duplicate Detection", 
      hint: "Comparing every pair of elements" 
    },
    back: { 
      definition: "Compare every element with all remaining elements.", 
      explanation: "Outer loop picks an element; inner loop checks if it matches any subsequent element.", 
      codeExample: "for i in range(len(nums)):\n    for j in range(i + 1, len(nums)):\n        if nums[i] == nums[j]:\n            return True\nreturn False" 
    }
  },
  {
    id: 4,
    concept: "DSA Brute Force - Time Complexity",
    category: "DSA Mission (Day 005)",
    front: { 
      title: "Brute Force Time Complexity", 
      hint: "Quadratically scaling comparisons" 
    },
    back: { 
      definition: "O(N^2)", 
      explanation: "Comparing all pairs requires N * (N - 1) / 2 comparisons in the worst case.", 
      codeExample: "# Time Complexity: O(N^2)" 
    }
  },
  {
    id: 5,
    concept: "DSA Brute Force - Space Complexity",
    category: "DSA Mission (Day 005)",
    front: { 
      title: "Brute Force Space Complexity", 
      hint: "No additional data structures" 
    },
    back: { 
      definition: "O(1)", 
      explanation: "No extra memory or external data structures are allocated.", 
      codeExample: "# Space Complexity: O(1)" 
    }
  },
  {
    id: 6,
    concept: "DSA Brute Force - Scalability Issue",
    category: "DSA Mission (Day 005)",
    front: { 
      title: "Why Brute Force Fails for Large Inputs", 
      hint: "Quadratic time limit exceeded" 
    },
    back: { 
      definition: "Comparisons scale quadratically, making execution extremely slow.", 
      explanation: "For N = 100,000, N^2 requires ~10 billion operations, causing TLE (Time Limit Exceeded).", 
      codeExample: "# O(N^2) is too slow for N > 10,000" 
    }
  },
  {
    id: 7,
    concept: "DSA Hash Set - Optimal Data Structure",
    category: "DSA Mission (Day 005)",
    front: { 
      title: "Natural Data Structure for Duplicates", 
      hint: "Unique elements container with fast lookups" 
    },
    back: { 
      definition: "Hash Set", 
      explanation: "Hash Set stores unique values and allows O(1) membership checks to see if an element was already seen.", 
      codeExample: "seen = set()" 
    }
  },
  {
    id: 8,
    concept: "DSA Hash Set - Initialization",
    category: "DSA Mission (Day 005)",
    front: { 
      title: "Creating an Empty Hash Set", 
      hint: "Python set() constructor" 
    },
    back: { 
      definition: "seen = set()", 
      explanation: "Creates an empty mutable set object to record encountered numbers.", 
      codeExample: "seen = set()" 
    }
  },
  {
    id: 9,
    concept: "DSA Hash Set - Membership Check",
    category: "DSA Mission (Day 005)",
    front: { 
      title: "Checking If Element Already Seen", 
      hint: "Python 'in' keyword for set lookup" 
    },
    back: { 
      definition: "if num in seen: return True", 
      explanation: "If num exists in set, a duplicate is found and we return True immediately.", 
      codeExample: "if num in seen:\n    return True" 
    }
  },
  {
    id: 10,
    concept: "DSA Hash Set - Adding Element",
    category: "DSA Mission (Day 005)",
    front: { 
      title: "Adding Unseen Element to Set", 
      hint: "set.add() method" 
    },
    back: { 
      definition: "seen.add(num)", 
      explanation: "If num is not in seen, add it to seen for subsequent iterations.", 
      codeExample: "if num in seen:\n    return True\nseen.add(num)" 
    }
  },
  {
    id: 11,
    concept: "DSA Hash Set - Complete Implementation",
    category: "DSA Mission (Day 005)",
    front: { 
      title: "Optimal Hash Set Solution Code", 
      hint: "Complete contains_duplicate function" 
    },
    back: { 
      definition: "Traverse nums, check membership in seen, add if not present", 
      explanation: "Central optimal pattern for Day 005 LeetCode 217.", 
      codeExample: "def contains_duplicate(nums):\n    seen = set()\n    for num in nums:\n        if num in seen:\n            return True\n        seen.add(num)\n    return False" 
    }
  },
  {
    id: 12,
    concept: "DSA Hash Set - Dry Run Duplicate Array",
    category: "DSA Mission (Day 005)",
    front: { 
      title: "Dry Run: [5, 8, 2, 5]", 
      hint: "Tracing set state step by step" 
    },
    back: { 
      definition: "5 -> {5}, 8 -> {5,8}, 2 -> {5,8,2}, 5 -> in seen! Return True", 
      explanation: "At second 5, membership check returns True immediately.", 
      codeExample: "# Dry Run: [5, 8, 2, 5] -> True" 
    }
  },
  {
    id: 13,
    concept: "DSA Hash Set - Dry Run Unique Array",
    category: "DSA Mission (Day 005)",
    front: { 
      title: "Dry Run: [1, 2, 3, 4]", 
      hint: "Tracing set state for unique items" 
    },
    back: { 
      definition: "1 -> {1}, 2 -> {1,2}, 3 -> {1,2,3}, 4 -> {1,2,3,4}. Return False", 
      explanation: "No duplicate encountered; loop completes naturally and returns False.", 
      codeExample: "# Dry Run: [1, 2, 3, 4] -> False" 
    }
  },
  {
    id: 14,
    concept: "DSA Hash Set - Time Complexity",
    category: "DSA Mission (Day 005)",
    front: { 
      title: "Hash Set Solution Time Complexity", 
      hint: "Single pass with O(1) set lookups" 
    },
    back: { 
      definition: "O(N)", 
      explanation: "Traverses array once with O(1) average time per set lookup.", 
      codeExample: "# Time Complexity: O(N)" 
    }
  },
  {
    id: 15,
    concept: "DSA Hash Set - Space Complexity",
    category: "DSA Mission (Day 005)",
    front: { 
      title: "Hash Set Solution Space Complexity", 
      hint: "Storing up to N unique elements" 
    },
    back: { 
      definition: "O(N)", 
      explanation: "Worst case requires storing up to N unique elements in the set.", 
      codeExample: "# Space Complexity: O(N)" 
    }
  },
  {
    id: 16,
    concept: "DSA Trade-off Comparison",
    category: "DSA Mission (Day 005)",
    front: { 
      title: "Brute Force vs Hash Set Comparison", 
      hint: "Time vs Space Trade-off" 
    },
    back: { 
      definition: "Brute Force: O(N^2) Time, O(1) Space | Hash Set: O(N) Time, O(N) Space", 
      explanation: "Hash Set trades extra memory (space) to dramatically improve runtime.", 
      codeExample: "# Brute Force: O(N^2)/O(1) vs Hash Set: O(N)/O(N)" 
    }
  },
  {
    id: 17,
    concept: "DSA Interview Pattern Recognition",
    category: "DSA Mission (Day 005)",
    front: { 
      title: "Keywords Indicating Hash Set / Hash Map", 
      hint: "Interview problem triggers" 
    },
    back: { 
      definition: "Keywords: Duplicate, Unique, Frequency, Already Seen", 
      explanation: "When problem mentions these keywords, think Hash Set or Hash Map first.", 
      codeExample: "# Duplicate / Unique -> Hash Set / Hash Map" 
    }
  },
  {
    id: 18,
    concept: "DSA Early Exit Behavior",
    category: "DSA Mission (Day 005)",
    front: { 
      title: "Behavior on Input [9, 9, 9]", 
      hint: "Immediate return on first duplicate match" 
    },
    back: { 
      definition: "Adds 9 -> {9}; next 9 is in seen -> returns True immediately", 
      explanation: "Exits on index 1 without inspecting remaining elements.", 
      codeExample: "# [9, 9, 9] -> returns True on index 1" 
    }
  },
  {
    id: 19,
    concept: "DSA Early Termination Optimization",
    category: "DSA Mission (Day 005)",
    front: { 
      title: "Why Early Return Is Important", 
      hint: "Avoiding unnecessary remaining iterations" 
    },
    back: { 
      definition: "Avoids processing the rest of the array unnecessarily.", 
      explanation: "Once a duplicate is confirmed, remaining elements do not need to be checked.", 
      codeExample: "if num in seen: return True # Early exit" 
    }
  },
  {
    id: 20,
    concept: "DSA Mini Challenge Objective",
    category: "DSA Mission (Day 005)",
    front: { 
      title: "Goal of Day 005 Mini Challenge", 
      hint: "Custom duplicate detection logic" 
    },
    back: { 
      definition: "Implement custom logic without using built-in set()", 
      explanation: "For nums = [12, 7, 9, 18, 5, 7, 10], expected output is 'Duplicate Found'.", 
      codeExample: "nums = [12, 7, 9, 18, 5, 7, 10]\n# Expected: Duplicate Found" 
    }
  },
  {
    id: 21,
    concept: "DSA Practical Application - Roll Number Validator",
    category: "DSA Mission (Day 005)",
    front: { 
      title: "Applying Hash Set to Roll Number Validation", 
      hint: "Real-world assignment connection" 
    },
    back: { 
      definition: "Store roll numbers in a set to detect duplicates during entry.", 
      explanation: "If roll number is in seen, report duplicate; otherwise add to seen.", 
      codeExample: "roll_numbers = [101, 102, 103, 101]\nseen = set()\nfor roll in roll_numbers:\n    if roll in seen:\n        print(\"Duplicate Roll Number:\", roll)\n    else:\n        seen.add(roll)" 
    }
  },
  {
    id: 22,
    concept: "DSA Tracking Unique vs Duplicate Sets",
    category: "DSA Mission (Day 005)",
    front: { 
      title: "Tracking Unique and Duplicate Sets", 
      hint: "Maintaining two separate sets" 
    },
    back: { 
      definition: "seen = set() for unique items | duplicates = set() for repeated items", 
      explanation: "If item is in seen, add to duplicates set; otherwise add to seen set.", 
      codeExample: "seen = set()\nduplicates = set()\nfor roll in roll_numbers:\n    if roll in seen:\n        duplicates.add(roll)\n    else:\n        seen.add(roll)" 
    }
  },
  {
    id: 23,
    concept: "DSA Common Pitfall",
    category: "DSA Mission (Day 005)",
    front: { 
      title: "Common Mistake in Contains Duplicate", 
      hint: "Order of check vs add" 
    },
    back: { 
      definition: "Adding element to set BEFORE checking if it exists.", 
      explanation: "Correct order: Check first (if num in seen), then add (seen.add(num)). Adding before checking causes every element to match itself!", 
      codeExample: "# WRONG: seen.add(num) before if num in seen!" 
    }
  },
  {
    id: 24,
    concept: "DSA Interview Explanation Strategy",
    category: "DSA Mission (Day 005)",
    front: { 
      title: "Explaining Contains Duplicate in an Interview", 
      hint: "Code + Verbal Explanation + Complexity" 
    },
    back: { 
      definition: "State algorithm (single pass + Hash Set), write code, and state complexities.", 
      explanation: "Traverse array once, check seen set in O(1) time. If found, return True. If loop finishes, return False. Time: O(N), Space: O(N).", 
      codeExample: "def contains_duplicate(nums):\n    seen = set()\n    for num in nums:\n        if num in seen:\n            return True\n        seen.add(num)\n    return False\n# Time: O(N), Space: O(N)" 
    }
  }
];

let code = fs.readFileSync('src/components/learning/workspaces/FlashcardWorkspace.tsx', 'utf8');

const dsaRegex = /("day005":[\s\S]*?"dsa_mission":\s*)\[[\s\S]*?\](\s*,\s*"sql_mission")/m;
const newDsaStr = `$1${JSON.stringify(dsa24Cards, null, 8)}$2`;

code = code.replace(dsaRegex, newDsaStr);
fs.writeFileSync('src/components/learning/workspaces/FlashcardWorkspace.tsx', code, 'utf8');
console.log('✅ Successfully replaced Day 005 DSA flashcards with 24 code-focused English cards!');
