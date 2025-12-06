'use client';

import { Select, SelectContent, SelectTrigger,SelectItem, SelectValue } from '@/components/ui/select';

import React from 'react'
import { RiAddCircleFill } from "react-icons/ri";
import { useGetWorkspaces } from '../api/use-get-workspaces';
import WorkspaceAvatar from './workspace_avatar';
import { useRouter } from 'next/navigation';
import { useWorkspaceID } from '../hook/use-workspace-id';
import { useCreateWorkspaceModel } from '../hook/use-create-workspace-modal';

function WorkspaceSwitcher() {


  const {open,setIsOpen} = useCreateWorkspaceModel();
  const {data:workspaces} = useGetWorkspaces();
  const router = useRouter();
  const workspace_id = useWorkspaceID();

  const onSelect = (id:string)=>{
    router.push(`/workspaces/${id}`)
  }
  return (
   
    <div className='flex flex-col gap-y-3'>
      <div className='flex items-center justify-between'>
        <p className='text-xs uppercase text-neutral-400'>WorkSpaces</p>
        <RiAddCircleFill onClick={open} className='size-5 cursor-pointer' />
      </div>

      <Select onValueChange={onSelect} value={workspace_id}>
        <SelectTrigger className='w-full bg-neutral-200 font-medium p-2'>
          <SelectValue  placeholder="No Workspace Selected ..."/>
        </SelectTrigger>
        <SelectContent>
         {
          (Array.isArray(workspaces) ? workspaces : workspaces?.documents || []).map((space)=>(
             <SelectItem  key={space.$id} value={space.$id}>
               <div className='flex justify-start items-center gap-3 font-medium'>
                  <WorkspaceAvatar name={space.name} imageUrl={space.imageURL} />
                   <span className='truncate'>{space.name}</span>
               </div>
            </SelectItem>
          ))
         }
        </SelectContent>
      </Select>

    </div>


  )
}

export default WorkspaceSwitcher