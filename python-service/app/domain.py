from typing import Any
from datetime import date, timedelta

def _n(d,k):
    try:v=int(d[k])
    except (KeyError,TypeError,ValueError):raise ValueError(f"{k} must be an integer.")
    if v<0:raise ValueError(f"{k} cannot be negative.")
    return v

def run_tool(tool:str,data:dict[str,Any])->dict[str,Any]:
    if tool!="habit_consistency":raise ValueError("Unknown tool.")
    target=_n(data,"targetCompletions"); completed=_n(data,"completedCount"); streak=_n(data,"currentStreak")
    if completed>target and target>0:raise ValueError("Completed count cannot exceed target completions.")
    return {"completionPct":round(completed/target*100,1) if target else 0,"remaining":max(0,target-completed),"currentStreak":streak,"status":"On target" if completed>=target else "In progress"}

def run_analytics(action:str,data:dict[str,Any])->dict[str,Any]:
    if action!="habit-trends":raise ValueError("Unknown analytics action.")
    days=data.get("days") or []; completed=sum(1 for d in days if d.get("completed") is True); total=len(days)
    if total==0:raise ValueError("days must be a non-empty list.")
    longest=0; current=0
    for item in days:
        if item.get("completed") is True: current+=1; longest=max(longest,current)
        else: current=0
    return {"trackedDays":total,"completedDays":completed,"adherencePct":round(completed/total*100,1),"longestStreakInRange":longest,"missedDays":total-completed}
