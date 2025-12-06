

import { client } from "@/lib/rpc";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { InferRequestType, InferResponseType } from "hono";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type ResponseType = InferResponseType<typeof client.api.workspaces["$post"]>;
type RequestType = InferRequestType<typeof client.api.workspaces["$post"]>;



export const useCreateWorkSpace = ()=>{


    const queryClient = useQueryClient();
    const router = useRouter();

const mutation = useMutation<ResponseType,Error,RequestType>({
    mutationFn: async ({form}) =>{

        const response = await client.api.workspaces["$post"]({form});
        if(!response.ok){
            throw new Error("Faild to Create WorkSpace");
        }

        return await response.json();

    },
    onSuccess: ()=> {
        toast.success("WorkSpace Created Successfully ....");
        queryClient.invalidateQueries({queryKey:["workspaces"]}); 
    },
    onError: ()=> {
        toast.error("Faild create Workspace")
    }
});

return mutation;

}


