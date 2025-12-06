
"use server";

import { data_base_id, members_id, project_id, work_space_id } from "@/config";
import { getMember } from "@/lib/utils";
import { AUTH_COOKIE } from "@/utils/constants";
import { error } from "console";
import { cookies } from "next/headers";
import { Account, Client, Databases, Query } from "node-appwrite";
import { createSessionClient } from "@/lib/server/appwrite";
import { ProjectTypes } from "./types";


export const getProject = async ({projectID}:{projectID:string})=>{

    try{
        const {databases,account} = await createSessionClient();
        const user = await account.get();

        const project = await databases.getDocument<ProjectTypes>(
            data_base_id,
            project_id,
            projectID
        );

        const member = await getMember({
            databases,
            userId:user.$id,
            workspaceId:project.workspace_id,
        });
       
        if(!member){
            return null;
        }

        

        return project;
        

    }
    catch(e){

        console.log(error);
        return null;

    }
}