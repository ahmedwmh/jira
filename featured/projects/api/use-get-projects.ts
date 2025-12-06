import { client } from "@/lib/rpc"
import { useQuery } from "@tanstack/react-query"

interface Props{
    workspaceId:string;
}


export const useGetProjects= ({workspaceId}:Props)=>{
    const query = useQuery({
        queryKey:["projects", workspaceId],
        queryFn: async ()=>{
            const response = await client.api.projects.$get({
                query:{workspaceId} 
            });

            if(!response.ok){
               throw new Error("faild to fetch workspaces");
            }

            const {data} = await response.json();

            return data;
        }
    });


    return query;
}