import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { sessionMiddleware } from "@/lib/sessionMiddleware";
import { bucket_id, data_base_id, members_id, work_space_id } from "@/config";
import { ID, Query } from "node-appwrite";
import { MemberRole } from "@/featured/members/types";
import { generateInviteCode, getMember } from "@/lib/utils";
import z, { email } from "zod";
import { createAdminClient } from "@/lib/server/appwrite";
import { error } from "console";




const app = new Hono()

.get("/",
        sessionMiddleware,
        zValidator("query",z.object({workspaceId:z.string()}))
        ,async(c)=>{
                const {users} = await createAdminClient();
                const databases = c.get("databases");
                const user = c.get("user");
                const {workspaceId} = c.req.valid("query");

                const member = await getMember({
                    databases,
                    workspaceId:workspaceId,
                    userId:user.$id
                });

                
                if(!member){
                    return c.json({error: "Unauthorized"},401);
                }

                const members = await databases.listDocuments(
                    data_base_id,
                    members_id,
                    [Query.equal("workspace_id",workspaceId)]
                );


                const populatedMembers = await Promise.all(
                    members.documents.map(async (member)=>{
                        const user = await users.get(member.user_id);

                        return {
                            ...member,
                            name: user.name || user.email,
                            email:user.email
                        }
                    })
                )


                return c.json({data:{
                    ...members,
                    documents:populatedMembers
                }})
              
        })

.delete("/:memberId",sessionMiddleware, async (c)=>{
        const {memberId} = c.req.param();
        const databases = c.get("databases");
        const user = c.get("user");


        const memberToDelete = await databases.getDocument(
            data_base_id,
            members_id,
            memberId
        );

        const allMembersInWorkspace = await databases.listDocuments(
            data_base_id,
            members_id,
            [Query.equal('workspace_id', memberToDelete.workspace_id)]
        )


        const member  = await getMember({
            databases,
            workspaceId:memberToDelete.workspace_id,
            userId:user.$id
        });


        if(!member){
            return c.json({error:"Unauthorized"}, 401);
        }

        if(member.$id !== memberToDelete.$id && member.role !== MemberRole.ADMIN){
            return c.json({error:"Unauthorized"}, 401);
        }


        if(allMembersInWorkspace.total === 1){
            return c.json({ error: "Cannot delete the only member" }, 400);
        }

        await databases.deleteDocument(
            data_base_id,
            members_id,
            memberId,
            
        );

            return c.json({data:{$id : memberToDelete.$id}})

    })  
    
.patch(
  "/:memberId",
  sessionMiddleware,
  zValidator("json", z.object({role: z.enum(MemberRole)}) ),
  async (c) => {
    const {memberId} = c.req.param();
    const {role} = c.req.valid("json");
    const user = c.get("user");
    const databases = c.get("databases");

    const memeberToUpdate = await databases.getDocument(
      data_base_id,
      members_id,
      memberId
    );

    const allMembersInWOrkspace =  await databases.listDocuments(
      data_base_id,
      members_id,
      [Query.equal("worksapce_id", memeberToUpdate.workspace_id)]
    );

    const member = await getMember({
      databases,
      workspaceId:memeberToUpdate.workspace_id,
      userId:user.$id
    });

    if(!member){
      return c.json({error:"Unauthorized"},401);
    }

    if(member.role !== MemberRole.ADMIN){
            return c.json({error:"Unauthorized"},401);

    }

    if(allMembersInWOrkspace.total === 1){
      return c.json ({error : "Cannot downgrade the only member"},400)
    }


    await databases.updateDocument(
      data_base_id,
      members_id,
      memberId,
      {
        role,
      }
    )

    return c.json({data:{$id:memeberToUpdate.$id}})





  }

)

export default app;        


