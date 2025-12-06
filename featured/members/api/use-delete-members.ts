

import { client } from "@/lib/rpc";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { InferRequestType, InferResponseType } from "hono";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type ResponseType = InferResponseType<typeof client.api.members[":memberId"]["$delete"],200>;
type RequestType = InferRequestType<typeof client.api.members[":memberId"]["$delete"]>;



export const useDeleteMember = ()=>{


    const queryClient = useQueryClient();
    const router = useRouter();

const mutation = useMutation<ResponseType,Error,RequestType>({
    mutationFn: async ({param}) =>{

        const response = await client.api.members[":memberId"]["$delete"]({param});
        if(!response.ok){
            throw new Error("Faild to Delete Members");
        }

        return await response.json();

    },
    onSuccess: ({data})=> {
        toast.success("WorkSpace Deleted Successfully ....");
        queryClient.invalidateQueries({queryKey:["members"]}); // cache workspaces FETCH
        queryClient.invalidateQueries({queryKey:["member", data.$id ]});  // cache DELETE
    },
    onError: ()=> {
        toast.error("Faild Delete Workspace")
    }
});

return mutation;

}


