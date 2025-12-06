
"use server";

import { data_base_id, members_id, work_space_id } from "@/config";
import { getMember } from "@/lib/utils";
import { AUTH_COOKIE } from "@/utils/constants";
import { error } from "console";
import { cookies } from "next/headers";
import { Account, Client, Databases, Query } from "node-appwrite";
import { WorkspaceTypes } from "./types";
import { createSessionClient } from "@/lib/server/appwrite";

export const getWorkspaces = async ()=>{

    try{
        const client =  new Client()
                        .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!)
                        .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID!);

        const session   =  (await cookies()).get(AUTH_COOKIE);       

        if(!session){
            return {documents:[], total:0};
        }
        client.setSession(session.value);

        const databases = new Databases(client);
        const account = new Account(client);
        const user = await account.get();

        const members = await databases.listDocuments(
            data_base_id,
            members_id,
            [Query.equal("user_id",user.$id)]
        );
       
        if(members.total  === 0){
            return {documents: [],total:0};
        }

        const workspacesIDS = members.documents.map((m)=> m.workspace_id)

        

        const workspace = await databases.listDocuments(
            data_base_id,
            work_space_id,
            [Query.contains("$id", workspacesIDS), Query.orderAsc("$createdAt")]
        );

        return workspace;
        

    }
    catch(e){

        console.log(error);
        return {documents: [],total:0};

    }
}

export const getWorkspace = async ({workspaceID}:{workspaceID:string})=>{

    try{
        const {databases,account} = await createSessionClient();
        
        const user = await account.get();
        const member = await getMember({
            databases,
            userId:user.$id,
            workspaceId:workspaceID,
        });
       
        if(!member){
            return null;
        }

        const workspace = await databases.getDocument<WorkspaceTypes>(
            data_base_id,
            work_space_id,
            workspaceID
        );

        return workspace;
        

    }
    catch(e){

        console.log(error);
        return null;

    }
}

export const getWorkspaceInfo = async({workspaceID}:{workspaceID:string})=>{
     const {databases,account} = await createSessionClient();
     const user = await account.get();

     const worksapce = await databases.getDocument<WorkspaceTypes>(
        data_base_id,
        work_space_id,
        workspaceID
     );

     return {name:worksapce.name}
}
