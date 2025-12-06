import { Models } from "node-appwrite";


export type WorkspaceTypes = Models.Document & {
    name:string,
    imageURL:string,
    inviteCode:string,
    user_id:string
}