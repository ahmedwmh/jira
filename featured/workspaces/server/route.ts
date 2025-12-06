import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { createWorkSpaceSchema, updateWorkspaceSchema } from "../schema";
import { sessionMiddleware } from "@/lib/sessionMiddleware";
import { bucket_id, data_base_id, members_id, work_space_id } from "@/config";
import { ID, Query } from "node-appwrite";
import { MemberRole } from "@/featured/members/types";
import { generateInviteCode, getMember } from "@/lib/utils";
import z from "zod";
import { error } from "console";
import { WorkspaceTypes } from "../types";

const app = new Hono()

   .get("/", sessionMiddleware, async (c)=>{

        const databases = c.get("databases");
        const users= c.get("user");


        
        const members = await databases.listDocuments(
            data_base_id,
            members_id,
            [Query.equal("user_id",users.$id)]
        );

        

        if(members.total  === 0){
            return c.json({data:{documents: [],total:0}});
        }

        const workspacesIDS = members.documents.map((m)=> m.workspace_id)

        console.log(workspacesIDS)

        const workspace = await databases.listDocuments(
            data_base_id,
            work_space_id,
            [Query.contains("$id", workspacesIDS), Query.orderAsc("$createdAt")]
        );

        return c.json({data: workspace});


        

   })
   .post(
        "/",
        zValidator("form",createWorkSpaceSchema),
        sessionMiddleware,
        async (c)=>{
            const databases = c.get("databases");
            const user = c.get("user");
            const storage = c.get("storage");

            const {name,imageURL} = c.req.valid("form");

            let uploadedImageUrl: string | undefined ;

            // upload file => storage => url
            if(imageURL instanceof File){

                const file = await storage.createFile(
                    bucket_id,
                    ID.unique(),
                    imageURL
                );

                const arrayBuffer = await storage.getFileView(
                bucket_id,
                file.$id
                );
                // FILE -> URL
                uploadedImageUrl = `data:image/png;base64,${Buffer.from(arrayBuffer).toString("base64")}`;
            }


            const workspace = await databases.createDocument(
                data_base_id,
                work_space_id,
                ID.unique(),
                {
                    name,
                    user_id:user.$id,
                    imageURL:uploadedImageUrl,
                    inviteCode:generateInviteCode(15)
                }
            );

            await databases.createDocument(
                data_base_id,
                members_id,
                ID.unique(),{
                    workspace_id:workspace.$id,
                    user_id:user.$id,
                    role:MemberRole.ADMIN
                }
            )

            return c.json({data:workspace})
        }
    )
    .patch(
        "/:workspaceId",
        sessionMiddleware,
        zValidator("form",updateWorkspaceSchema),
        async (c)=>{

            const databases = c.get('databases');
            const user = c.get("user");
            const storage = c.get("storage");

            const { workspaceId  } = c.req.param() ;

            console.log("workspaceID",workspaceId);

            const {name,imageURL} = c.req.valid("form");

            const member = await getMember({
                databases,
                workspaceId,
                userId:user.$id
            })

            if(!member || member.role !== MemberRole.ADMIN){
                return  c.json({error: "Unauthorized"}, 401);
            }

            let uploadedImageUrl: string | undefined ;

            // upload file => storage => url
            if(imageURL instanceof File){

                const file = await storage.createFile(
                    bucket_id,
                    ID.unique(),
                    imageURL
                );

                const arrayBuffer = await storage.getFileView(
                bucket_id,
                file.$id
                );
                // FILE -> URL
                uploadedImageUrl = `data:image/png;base64,${Buffer.from(arrayBuffer).toString("base64")}`;
            }
            else {
                uploadedImageUrl = imageURL ;
            }

            const workspace = await databases.updateDocument(
                data_base_id,
                work_space_id,
                workspaceId,
                {
                    name,
                    imageURL:uploadedImageUrl
                }
            );


            return c.json({data:workspace});



        }
    )
    .delete("/:workspaceId",sessionMiddleware, async (c)=>{
        const databases = c.get("databases");
        const user = c.get("user");

        const {workspaceId} = c.req.param();

        const member = await getMember({
                databases,
                workspaceId,
                userId:user.$id
            })

            if(!member || member.role !== MemberRole.ADMIN){
                return  c.json({error: "Unauthorized"}, 401);
            }

            await databases.deleteDocument(
                data_base_id,
                work_space_id,
                workspaceId
            );

            return c.json({data:{$id : workspaceId}})

    })
    .post("/:workspaceId/reset-invite-code",sessionMiddleware, async (c)=>{

        const databases = c.get("databases");
        const user = c.get("user");

        const {workspaceId} =  c.req.param();

        const member = await getMember({
                databases,
                workspaceId,
                userId:user.$id
            })

        if(!member || member.role !== MemberRole.ADMIN){
            return  c.json({error: "Unauthorized"}, 401);
        }

        const worksapce = await databases.updateDocument(
            data_base_id,
            work_space_id,
            workspaceId,
            {
                inviteCode:generateInviteCode(15)
            }
        );

        return c.json({data:worksapce})



    })
    .post("/:workspaceId/join",
        sessionMiddleware,
        zValidator("json",z.object({code: z.string()})), 
        async (c)=>{

        const {workspaceId} =  c.req.param();  
        const {code} = c.req.valid("json");  

        const databases = c.get("databases");
        const user = c.get("user");

        const member = await getMember({
                databases,
                workspaceId,
                userId:user.$id
        });

        if(member){
            return c.json({error: "Already a Member"},400)
        }

        const worksapce = await databases.getDocument<WorkspaceTypes>(
            data_base_id,
            work_space_id,
            workspaceId
        );

        await databases.createDocument(
            data_base_id,
            members_id,
            ID.unique(),
            {
                workspace_id : workspaceId,
                user_id: user.$id,
                role:MemberRole.MEMBER
            }
            
        );

        return c.json({data: worksapce})


})
   



export default app;
