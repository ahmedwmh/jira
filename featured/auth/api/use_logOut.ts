import { client } from "@/lib/rpc";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { InferResponseType } from "hono";
import { useRouter } from "next/navigation";
import { toast } from "sonner";




type ResponseType = InferResponseType<typeof client.api.auth.logout["$post"]>;


export const useLogOut = ()=>{

  const queryClient = useQueryClient();
  const router = useRouter();

  const mutation = useMutation<ResponseType,Error>({
    mutationFn: async ()=>{

        const response = await client.api.auth.logout["$post"]();
        if(!response.ok){
            throw new Error("Faild to LogOut");
        }

        return await response.json();
    },
    onSuccess: ()=> {
        toast.success("LogOut ...");
        router.refresh();
        queryClient.invalidateQueries({queryKey:["current"]}); 
        queryClient.invalidateQueries({queryKey:["workspaces"]}); 
    },
    onError: ()=> {
        toast.error("Faild to LogOut")
    }
  });


  return mutation;



}