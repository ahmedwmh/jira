import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { sessionMiddleware } from "@/lib/sessionMiddleware";
import { bucket_id, data_base_id, members_id, project_id, work_space_id } from "@/config";
import { ID, Query } from "node-appwrite";
import { MemberRole } from "@/featured/members/types";
import { getMember } from "@/lib/utils";
import z from "zod";
import { error } from "console";
import { ProjectTypes } from "../types";
import { createProjectSchema, updateProjectSchema } from "../schema";

const app = new Hono()

.get(
  "/",
  sessionMiddleware,
  zValidator("query", z.object({ workspaceId: z.string() })),
  async (c) => {
    const user = c.get("user");
    const databases = c.get("databases");
    const { workspaceId } = c.req.valid("query");


    if (!workspaceId) {
      return c.json({ error: "Missing workspaceId" }, 400);
    }

    const member = await getMember({
      databases,
      workspaceId,
      userId: user.$id,
    });


    if (!member) {
      return c.json({ error: "Unauthorized - No Valid Member" }, 401);
    }

    const projects = await databases.listDocuments<ProjectTypes>(
      data_base_id,
      project_id,
      [
        Query.equal("workspace_id", workspaceId), 
        Query.orderDesc("$createdAt"),
      ]
    );

    return c.json({ data: projects });
  }
)
.post(
  "/",
  sessionMiddleware,
   zValidator("form",createProjectSchema),
    async (c)=>{
      const user = c.get("user");
      const databases = c.get("databases");
      const storage = c.get("storage");

      const {name,ImgUrl,workspace_id} = c.req.valid("form");

      const member = await getMember({
        databases,
        workspaceId:workspace_id,
        userId:user.$id,
      });

       if (!member) {
        return c.json({ error: "Unauthorized - No Valid Member" }, 401);
      }

      let uploadedImageUrl: string | undefined ;

            // upload file => storage => url
      if(ImgUrl instanceof File){

          const file = await storage.createFile(
                  bucket_id,
                  ID.unique(),
                  ImgUrl,
                  );

          const arrayBuffer = await storage.getFileView(
                bucket_id,
                file.$id
                );
                // FILE -> URL
          uploadedImageUrl = `data:image/png;base64,${Buffer.from(arrayBuffer).toString("base64")}`;
      }

      const project = await databases.createDocument(
        data_base_id,
        project_id,
        ID.unique(),
        {
          name,
          ImgUrl: uploadedImageUrl,
          workspace_id:workspace_id
        }
      );

      return c.json({data:project});










})
.patch(
        "/:projectID",
        sessionMiddleware,
        zValidator("form",updateProjectSchema),
        async (c)=>{

            const databases = c.get('databases');
            const user = c.get("user");
            const storage = c.get("storage");

            const { projectID  } = c.req.param() ;

            console.log("projectID",projectID);

            const {name,ImgUrl} = c.req.valid("form");

            const existingProject = await databases.getDocument<ProjectTypes>(
              data_base_id,
              project_id,
              projectID,
            )

            console.log("existingProject", existingProject);

            const member = await getMember({
                databases,
                workspaceId: existingProject.workspace_id,
                userId:user.$id
            })

            if(!member){
                return  c.json({error: "Unauthorized"}, 401);
            }

            let uploadedImageUrl: string | undefined ;

            // upload file => storage => url
            if(ImgUrl instanceof File){

                const file = await storage.createFile(
                    bucket_id,
                    ID.unique(),
                    ImgUrl
                );

                const arrayBuffer = await storage.getFileView(
                bucket_id,
                file.$id
                );
                // FILE -> URL
                uploadedImageUrl = `data:image/png;base64,${Buffer.from(arrayBuffer).toString("base64")}`;
            }
            else {
                uploadedImageUrl = ImgUrl ;
            }

            const project = await databases.updateDocument(
                data_base_id,
                project_id,
                projectID,
                {
                    name,
                    ImgUrl:uploadedImageUrl
                }
            );

            console.log("project PATCH",project);

            return c.json({data:project});



        }
    )
.delete("/:projectID",sessionMiddleware, async (c)=>{
        const databases = c.get("databases");
        const user = c.get("user");

        const {projectID} = c.req.param();

        const existingProject = await databases.getDocument<ProjectTypes>(
          data_base_id,
          project_id,
          projectID
          
        )

        const member = await getMember({
                databases,
                workspaceId:existingProject.workspace_id,
                userId:user.$id
            })

            if(!member ){
                return  c.json({error: "Unauthorized"}, 401);
            }

            await databases.deleteDocument(
                data_base_id,
                project_id,
                projectID
            );

            return c.json({data:{$id : projectID}})

    })    

export default app;