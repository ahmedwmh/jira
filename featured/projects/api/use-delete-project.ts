

import { client } from "@/lib/rpc";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { InferRequestType, InferResponseType } from "hono";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

type ResponseType = InferResponseType<typeof client.api.projects[":projectID"]["$delete"],200>;
type RequestType = InferRequestType<typeof client.api.projects[":projectID"]["$delete"]>;



export const useDeleteProject = ()=>{


    const queryClient = useQueryClient();
    const router = useRouter();

const mutation = useMutation<ResponseType,Error,RequestType>({
    mutationFn: async ({param}) =>{

        const response = await client.api.projects[":projectID"]["$delete"]({param});
        if(!response.ok){
            throw new Error("Faild to Project projects use-delete-project");
        }

        return await response.json();

    },
    onSuccess: ({data})=> {
        toast.success("project Deleted Successfully ....");
        queryClient.invalidateQueries({queryKey:["projects"]}); // cache projects FETCH
        queryClient.invalidateQueries({queryKey:["project", data.$id ]});  // cache DELETE
    },
    onError: ()=> {
        toast.error("Faild Delete projects use-delete-project")
    }
});

return mutation;

}


