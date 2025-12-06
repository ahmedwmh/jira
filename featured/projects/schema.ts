import {z} from 'zod';


export const createProjectSchema = z.object({
    name: z.string().trim().min(1,"Required"),
    ImgUrl: z.union([
        z.instanceof(File),
        z.string().transform(

            (value)=> value === "" ? undefined : value 
            
        ).optional(),
    ]),
    workspace_id:z.string()
});

export const updateProjectSchema = z.object({
    name: z.string().trim().min(1,"Minimum 1 character required"),
    ImgUrl: z.union([
        z.instanceof(File),
        z.string().transform(

            (value)=> value === "" ? undefined : value 
            
        ).optional(),
    ]),
   
})