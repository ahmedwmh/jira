

import { client } from "@/lib/rpc";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { InferRequestType, InferResponseType } from "hono";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type ResponseType = InferResponseType<typeof client.api.workspaces[":workspaceId"]["reset-invite-code"]["$post"],200>;
type RequestType = InferRequestType<typeof client.api.workspaces[":workspaceId"]["reset-invite-code"]["$post"]>;



export const useResetInviteCode = ()=>{


    const queryClient = useQueryClient();
    const router = useRouter();

const mutation = useMutation<ResponseType,Error,RequestType>({
    mutationFn: async ({param}) =>{

        const response = await client.api.workspaces[":workspaceId"]["reset-invite-code"]["$post"]({param});
        if(!response.ok){
            throw new Error("Faild to Reset Invite Code");
        }

        return await response.json();

    },
    onSuccess: ({data})=> {
        toast.success("Reset Invite Code Updated Successfully ....");
        queryClient.invalidateQueries({queryKey:["workspaces"]}); // cache workspaces FETCH
        queryClient.invalidateQueries({queryKey:["workspace", data.$id ]});  // cache DELETE
    },
    onError: ()=> {
        toast.error("Faild Reset Invite Code")
    }
});

return mutation;

}


