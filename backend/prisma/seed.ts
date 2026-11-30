import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";
const prisma=new PrismaClient();
async function main(){
 const email="demo@habitsgarden.local";
 const found=await prisma.user.findUnique({where:{email}});
 if(found){ console.log("Demo workspace already seeded."); return; }
 const org=await prisma.organization.create({data:{name:"Habits Garden Demo Workspace"}});
 const user=await prisma.user.create({data:{orgId:org.id,name:"Demo Owner",email,passwordHash:await bcrypt.hash("ChangeMe123!",12),role:"owner"}});
 const delegate=(prisma as any)["habit"];
 await delegate.createMany({data:[{"title": "Read for 20 minutes", "status": "active", "priority": "normal", "description": "5 days / week", "metadata": {}, "orgId": "__ORG_ID__"}, {"title": "Walk after lunch", "status": "active", "priority": "normal", "description": "Daily", "metadata": {}, "orgId": "__ORG_ID__"}, {"title": "Plan tomorrow", "status": "paused", "priority": "normal", "description": "Weekdays", "metadata": {}, "orgId": "__ORG_ID__"}] .map((x:any)=>({...x,orgId:org.id}))});
 const rows=await delegate.findMany({where:{orgId:org.id},select:{id:true,title:true}});
 await prisma.activity.createMany({data:rows.map((row:any)=>({orgId:org.id,recordId:row.id,actorId:user.id,action:"seed.created",details:`Demo record: ${row.title}`}))});
 console.log("Seeded Habits Garden. Login: "+email+" / ChangeMe123!");
}
main().catch((e)=>{console.error(e);process.exit(1);}).finally(()=>prisma.$disconnect());
