#############################################################
# 🚀 DAY 003: AI SMART TASK MANAGER (CLI)
#############################################################

# Global list to store task dictionaries
tasks = []

# Main application loop
while True:
    print("\n=== AI SMART TASK MANAGER ===")
    print("1. Add Task")
    print("2. View Tasks")
    print("3. Search Task")
    print("4. Delete Task")
    print("5. Mark Completed")
    print("6. Exit")
    
    choice = input("\nEnter choice (1-6): ")
    
    # ==========================================
    # TODO 1: Add Task
    # Take title, category, priority & append dict to tasks
    # ==========================================
    if choice == "1":
        pass

    # ==========================================
    # TODO 2: View All Tasks
    # Loop over tasks list and print details
    # ==========================================
    elif choice == "2":
        pass

    # ==========================================
    # TODO 3: Search Task by Title
    # Loop over tasks list to find matching title
    # ==========================================
    elif choice == "3":
        pass

    # ==========================================
    # TODO 4: Delete Task by Title
    # Find task and remove from tasks list
    # ==========================================
    elif choice == "4":
        pass

    # ==========================================
    # TODO 5: Mark Task Completed
    # Update task['completed'] = True
    # ==========================================
    elif choice == "5":
        pass

    # ==========================================
    # TODO 6: Exit & Summary Dashboard
    # ==========================================
    elif choice == "6":
        print("Thank you for using AI Smart Task Manager!")
        break
    else:
        print("Invalid choice! Enter a number between 1 and 6.")
