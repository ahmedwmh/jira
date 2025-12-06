import { sessionMiddleware } from "@/lib/sessionMiddleware";
import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { createTaskSchema, getTaskSchema } from "../schema";
import { getMember } from "@/lib/utils";
import { data_base_id, members_id, project_id, tasks_id } from "@/config";
import { ID, Query } from "node-appwrite";
import { createAdminClient } from "@/lib/server/appwrite";
import { Task } from "../types";
import { ProjectTypes } from "@/featured/projects/types";
import { Member } from "@/featured/members/types";


const app = new Hono()

.get("/",
    sessionMiddleware,
    zValidator("query", getTaskSchema),
     async (c)=>{

        const {users} = await createAdminClient();
        const databases = c.get("databases");
        const user = c.get("user");

        const {workspaces_id,project_id,status,search,assignee_id,dueDate} = c.req.valid("query");

         const member = await getMember({
            databases,
            workspaceId:workspaces_id,
            userId:user.$id
        });

        if(!member){
            return c.json({error:"Unauthorized"},401);
        }

        const query = [
            Query.equal("workspaces_id", workspaces_id),
            Query.orderDesc("$createdAt")
        ];

        if(project_id){
            console.log({project_id});
            query.push(Query.equal("project_id",project_id));
        }

        if(status){
            console.log({status});
            query.push(Query.equal("status",status));
        }

        if(assignee_id){
            console.log({assignee_id});
            query.push(Query.equal("assignee_id",assignee_id));
        }

        if(dueDate){
            console.log({dueDate});
            query.push(Query.equal("dueDate",dueDate));
        }

        if(search){
            console.log({search});
            query.push(Query.equal("name",search));
        }

        const tasks = await databases.listDocuments<Task> (
            data_base_id,
            tasks_id,
            query
        );

        const projectIds = tasks.documents.map((task)=> task.project_id); // projects id
        const assigneeIds = tasks.documents.map((task)=> task.assignee_id); // assignee_id

        const projects = await databases.listDocuments<ProjectTypes>(
            data_base_id,
            project_id,
            projectIds.length > 0 ? [Query.contains("$id", projectIds)] : [],

        );

         const members = await databases.listDocuments<Member>(
            data_base_id,
            members_id,
            assigneeIds.length > 0 ? [Query.contains("$id", assigneeIds)] : [],

        );

        const assignees = await Promise.all(
            members.documents.map(async(member)=> {
                const user = await users.get(member.user_id);

                return {
                    ...member,
                    name : user.name || user.email,
                    email: user.email
                }
            })
        );

        

        const populatedTasks = tasks.documents.map((task)=>{
            const project = projects.documents.find((pro)=> pro.$id === task.project_id);
            const assignee = assignees.find((assig)=> assig.$id === task.assignee_id);

            return {
                ...task,
                project,
                assignee,
            }
        });

        return c.json({
            data: {
                ...tasks,
                documents:populatedTasks
            }
        })



     }
    
    )
.get("/:taskId",
    sessionMiddleware,
     async (c)=>{
        const {taskId} = c.req.param();
        const {users} = await createAdminClient();
        const databases = c.get("databases");
        const currentUser = c.get("user");

        const task = await databases.getDocument<Task>(
            data_base_id,
            tasks_id,
            taskId,
        )



         const currentMember = await getMember({
            databases,
            workspaceId:task.workspaces_id,
            userId:currentUser.$id
        });

        if(!currentMember){
            return c.json({error:"Unauthorized"},401);
        }

        const project = await databases.getDocument<ProjectTypes>(
            data_base_id,
            project_id,
            task.project_id
        );

        const member = await databases.getDocument(
            data_base_id,
            members_id,
            task.assignee_id
        );

        const user = await users.get(member.user_id);


        const assignee = {
            ...member,
            name:user.name || user.email,
            email :user.email
        }

        return c.json ({
            data: {
                ...task,
                project,
                assignee
            }
        })
 
        

     }
    
    )    
.post("/",
     sessionMiddleware,
     zValidator("json", createTaskSchema),
     async (c)=>{
        const user = c.get("user");
        const databases = c.get("databases");

        const {name,status,workspaces_id,project_id,dueDate,assignee_id} = c.req.valid("json");

        const member = await getMember({
            databases,
            workspaceId:workspaces_id,
            userId:user.$id
        });

        if(!member){
            return c.json({error:"Unauthorized"},401);
        }

        const highestPositionTask =  await databases.listDocuments(
            data_base_id,
            tasks_id,
            [
                Query.equal("status",status),
                Query.equal("workspaces_id", workspaces_id),
                Query.orderAsc("position"),
                Query.limit(1),
            ]);

            
            console.log(highestPositionTask)
        
        const new_position = highestPositionTask.documents.length > 0 ?
            
                            highestPositionTask.documents[0].position + 1000 : 1000;

        
        const task = await databases.createDocument(
            data_base_id,
            tasks_id,
            ID.unique(),
           {
             name,
             status,
             workspaces_id,
             project_id,
             dueDate,
             assignee_id,
             position:new_position

             
           }

        ) ;
        
        
        return c.json({data: task})


     }
    )


export default app;