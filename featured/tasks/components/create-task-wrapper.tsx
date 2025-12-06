import React from 'react'
import CreateTaskForm from './create-task-form';
import { useWorkspaceID } from '@/featured/workspaces/hook/use-workspace-id';
import { useGetProjects } from '@/featured/projects/api/use-get-projects';
import { useGetMembers } from '@/featured/members/api/use-get-members';
import { Card, CardContent } from '@/components/ui/card';
import { Loader } from 'lucide-react';

interface Props {
    onCancel : ()=> void ;
}

function CreateTaskWrapper({onCancel}: Props) {

   const workspace_id = useWorkspaceID(); 
   const {data:projects , isLoading:isLoadingProjects}= useGetProjects({workspaceId:workspace_id});
   const {data:members , isLoading:isLoadingMembers}= useGetMembers({workspaceId:workspace_id}); 

   const projectOptions = projects?.documents.map((project)=>({
    id:project.$id,
    name:project.name,
    ImgUrl:project.ImgUrl
   }));

   const memberOptions = members?.documents.map((member)=>({
    id:member.$id,
    name:member.name,
   }));

   const isLoading = isLoadingProjects || isLoadingMembers;

   if(isLoading){
    return (
        <Card className='w-full h-[700px] border-none shadow-none'>
            <CardContent className='flex items-center justify-center'>
                <Loader className='size-5 animate-spin text-muted'/>
            </CardContent>
        </Card>
    )
   }


  return (
    <CreateTaskForm 
    onCancel={onCancel} 
    projectOptions={projectOptions ?? []}
    memberOptions={memberOptions ?? []}

    />
  )
}

export default CreateTaskWrapper