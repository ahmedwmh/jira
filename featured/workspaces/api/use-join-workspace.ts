

import { client } from "@/lib/rpc";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { InferRequestType, InferResponseType } from "hono";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type ResponseType = InferResponseType<typeof client.api.workspaces[":workspaceId"]["join"]["$post"],200>;
type RequestType = InferRequestType<typeof client.api.workspaces[":workspaceId"]["join"]["$post"]>;



export const useJoinWorkspace = ()=>{


    const queryClient = useQueryClient();
    const router = useRouter();

const mutation = useMutation<ResponseType,Error,RequestType>({
    mutationFn: async ({param,json}) =>{

        const response = await client.api.workspaces[":workspaceId"]["join"]["$post"]({param,json});
        if(!response.ok){
            throw new Error("Faild to Join Workspace");
        }

        return await response.json();

    },
    onSuccess: ({data})=> {
        toast.success("Joined Successfully ....");
        queryClient.invalidateQueries({queryKey:["workspaces"]}); // cache workspaces FETCH
        queryClient.invalidateQueries({queryKey:["workspace", data.$id ]});  // cache DELETE
    },
    onError: ()=> {
        toast.error("Faild to Join Workspace")
    }
});

return mutation;

}


