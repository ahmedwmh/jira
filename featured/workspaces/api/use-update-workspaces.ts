

import { client } from "@/lib/rpc";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { InferRequestType, InferResponseType } from "hono";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type ResponseType = InferResponseType<typeof client.api.workspaces[":workspaceId"]["$patch"],200>;
type RequestType = InferRequestType<typeof client.api.workspaces[":workspaceId"]["$patch"]>;



export const useUpdateWorkSpace = ()=>{


    const queryClient = useQueryClient();
    const router = useRouter();

const mutation = useMutation<ResponseType,Error,RequestType>({
    mutationFn: async ({form,param}) =>{

        const response = await client.api.workspaces[":workspaceId"]["$patch"]({form,param});
        if(!response.ok){
            throw new Error("Faild to Update WorkSpace");
        }

        return await response.json();

    },
    onSuccess: ({data})=> {
        toast.success("WorkSpace Updated Successfully ....");
        queryClient.invalidateQueries({queryKey:["workspaces"]}); 
        queryClient.invalidateQueries({queryKey:["workspace",data.$id]}); 
    },
    onError: ()=> {
        toast.error("Faild Updated Workspace")
    }
});

return mutation;

}


