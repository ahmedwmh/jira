import { Models } from "node-appwrite";


export type ProjectTypes = Models.Document & {
    name:string,
    ImgUrl:string,
    workspace_id:string
}