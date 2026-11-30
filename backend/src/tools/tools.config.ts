export const tools = [
  {
    "key": "habit_consistency",
    "name": "Habit consistency",
    "description": "Compare completed routines with a target and current streak.",
    "fields": [
      {
        "key": "targetCompletions",
        "label": "Target completions",
        "type": "number",
        "default": 20
      },
      {
        "key": "completedCount",
        "label": "Completed routines",
        "type": "number",
        "default": 17
      },
      {
        "key": "currentStreak",
        "label": "Current streak (days)",
        "type": "number",
        "default": 9
      }
    ]
  }
] as const;
