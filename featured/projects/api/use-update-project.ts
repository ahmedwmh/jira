

import { client } from "@/lib/rpc";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { InferRequestType, InferResponseType } from "hono";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type ResponseType = InferResponseType<typeof client.api.projects[":projectID"]["$patch"],200>;
type RequestType = InferRequestType<typeof client.api.projects[":projectID"]["$patch"]>;



export const useUpdateProject = ()=>{


    const queryClient = useQueryClient();
    const router = useRouter();

const mutation = useMutation<ResponseType,Error,RequestType>({
    mutationFn: async ({form,param}) =>{

        const response = await client.api.projects[":projectID"]["$patch"]({form,param});
        if(!response.ok){
            throw new Error("Faild to Update projects");
        }

        return await response.json();

    },
    onSuccess: ({data})=> {
        toast.success("projects Update Successfully ....");
        queryClient.invalidateQueries({queryKey:["projects"]}); 
        queryClient.invalidateQueries({queryKey:["project", data.$id]}); 
    },
    onError: ()=> {
        toast.error("Faild Update projects")
    }
});

return mutation;

}


