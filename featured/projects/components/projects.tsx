
'use client';

import { useWorkspaceID } from "@/featured/workspaces/hook/use-workspace-id";
import { usePathname } from "next/navigation";
import { RiAddCircleFill } from "react-icons/ri";
import { useGetProjects } from "../api/use-get-projects";
import Link from "next/link";
import { useCreateProjectModel } from "../hooks/use-create-project-model";
import ProjectAvatar from "./project-avatar";
import { cn } from "@/lib/utils";


export default function Projects (){
const pathname = usePathname();
const {open} = useCreateProjectModel();
const workspaceId = useWorkspaceID();
const {data} = useGetProjects({workspaceId:workspaceId});

console.log(data?.documents);

return (
    <div className="flex flex-col gap-y-2 mt-2 ">
        <div className="flex items-center justify-between">
            <p className="text-xs uppercase text-neutral-500">Projects</p>
            <RiAddCircleFill onClick={open}  className="size-5 text-neutral-500 hover:text-white cursor-pointer transition"/>
        </div>

    <div className="mt-4 flex flex-col gap-y-2">
        {
        data?.documents.map((value,index)=>{
            const href = `/workspaces/${workspaceId}/projects/${value.$id}`;
            const isActive = pathname === href;
            return (
                <Link href={href} key={value.$id}>
                    <div className={cn(
                        "flex items-center gap-2.5 p-2.5 rounded-md cursor-pointer",
                        isActive && "bg-blue-600 text-white "
                        )}>
                        <ProjectAvatar image={value.ImgUrl} name={value.name}/>
                        <span>
                            {value.name}
                        </span>
                    </div>
                </Link>
            )
        })
    }
    </div>

    </div>

    
)


}