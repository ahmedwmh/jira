

import { client } from "@/lib/rpc";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { InferRequestType, InferResponseType } from "hono";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type ResponseType = InferResponseType<typeof client.api.members[":memberId"]["$patch"],200>;
type RequestType = InferRequestType<typeof client.api.members[":memberId"]["$patch"]>;



export const useUpdateMembers = ()=>{


    const queryClient = useQueryClient();
    const router = useRouter();

const mutation = useMutation<ResponseType,Error,RequestType>({
    mutationFn: async ({param,json}) =>{

        const response = await client.api.members[":memberId"]["$patch"]({param,json});
        if(!response.ok){
            throw new Error("Faild to Update Members");
        }

        return await response.json();

    },
    onSuccess: ({data})=> {
        toast.success("Members Updated Successfully ....");
        queryClient.invalidateQueries({queryKey:["members"]}); 
        queryClient.invalidateQueries({queryKey:["member",data.$id]}); 
    },
    onError: ()=> {
        toast.error("Faild Updated Members")
    }
});

return mutation;

}


