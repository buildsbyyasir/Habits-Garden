import { tools } from "./tools.config";
type Input = Record<string, unknown>;
const num=(input:Input,key:string)=>{const value=Number(input[key]);if(!Number.isFinite(value)||value<0)throw new Error(`${key} must be a non-negative number.`);return value;};
const bool=(input:Input,key:string)=>input[key]===true||input[key]==="true"||input[key]===1;
const clamp=(v:number,min:number,max:number)=>Math.min(max,Math.max(min,v));
const round=(v:number,digits=2)=>Number(v.toFixed(digits));
const pct=(a:number,b:number)=>b===0?0:round(a/b*100,1);
const scale=(input:Input,key:string)=>{const v=num(input,key);if(v<1||v>5)throw new Error(`${key} must be between 1 and 5.`);return v;};
export function runDomainTool(key:string,input:Input){
  if(!tools.some(tool=>tool.key===key))throw new Error("Unknown tool.");
  switch(key){
    case "habit_consistency": {
      const target=num(input,"targetCompletions"); const completed=num(input,"completedCount"); const streak=num(input,"currentStreak");
      if(completed>target) throw new Error("Completed count cannot exceed the target.");
      const rate=pct(completed,target); return {completionPct:rate,remaining:Math.max(0,target-completed),targetMet:completed>=target,streakDays:streak,consistency:rate>=85?"Strong":rate>=60?"Building":"Needs attention"};
    }
    default: throw new Error("Tool is not implemented.");
  }
}
