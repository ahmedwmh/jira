

import { client } from "@/lib/rpc";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { InferRequestType, InferResponseType } from "hono";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type ResponseType = InferResponseType<typeof client.api.tasks["$post"],200>;
type RequestType = InferRequestType<typeof client.api.tasks["$post"]>;



export const useCreateTask = ()=>{


    const queryClient = useQueryClient();
    const router = useRouter();

const mutation = useMutation<ResponseType,Error,RequestType>({
    mutationFn: async ({json}) =>{

        const response = await client.api.tasks["$post"]({json});
        if(!response.ok){
            throw new Error("Faild to Create task");
        }

        return await response.json();

    },
    onSuccess: ()=> {
        toast.success("task Created Successfully ....");
        queryClient.invalidateQueries({queryKey:["tasks"]}); 
    },
    onError: ()=> {
        toast.error("Faild create task")
    }
});

return mutation;

}


