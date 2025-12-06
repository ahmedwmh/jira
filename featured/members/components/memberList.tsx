'use client';


import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Separator } from '@/components/ui/separator';
import { useWorkspaceID } from '@/featured/workspaces/hook/use-workspace-id';
import { ArrowLeftIcon, MoreVerticalIcon } from 'lucide-react';
import Link from 'next/link';
import React from 'react'
import { size } from 'zod';
import { useGetMembers } from '../api/use-get-members';
import MemberAvatar from './MemberAvatar';
import { useConfirem } from '@/components/hook/useConfirm';
import { useDeleteMember } from '../api/use-delete-members';
import { useUpdateMembers } from '../api/use-update-members';
import { MemberRole } from '../types';

function MemberList() {
    const workspaceId = useWorkspaceID();
    const {data} = useGetMembers({workspaceId});
    const [ConfirmDialog,confirm] = useConfirem(
        "Remove Member",
        "this member will be removed from the worksapce",
        "destructive"
    )

    const {mutate:deleteMember,isPending: isDeletingMember} = useDeleteMember();

    const {mutate:updateMember,isPending: isUpdatingMember} = useUpdateMembers();

    const handleDeleteMember = async(memberId:string) =>{
        const ok = await confirm();
        if(!ok) return ;

        deleteMember({param:{memberId}} , {
            onSuccess:()=>{
                window.location.reload();
            }
        })
    }

    const handleUpdateMember = async (memberId:string,role:MemberRole)=> {
        updateMember({
            json:{role},
            param:{memberId}
        })
    }



  return (
    <Card className='w-full h-full border-none shadow-none'>
        <ConfirmDialog />
        <CardHeader className='flex flex-row items-center gap-x-4 p-7 space-y-0'>
            <Button asChild variant={'secondary'} size={'sm'}>
                <Link href={`/workspaces/${workspaceId}`}>
                <ArrowLeftIcon className='size-4 mr-2' />
                Back
                </Link>
            </Button>
            <CardTitle className='text-xl font-bold'>
                Members List
            </CardTitle>
        </CardHeader>

        <div className="px-7">
            <Separator />
        </div>

        <CardContent className='p-7'>
           {
            data?.documents.map((member,index)=>(
            <div key={member.$id} className='flex items-center gap-2 mb-2 p-4 rounded-md bg-neutral-800'>
                {/* MemberAvatar */}
                <MemberAvatar className='size-10' fallbackClassName='text-lg' name={member.name}/>

                <div className='flex flex-col'>
                    <p className='text-sm font-medium'>{member.name}</p>
                    <p className='text-sm  text-muted-foreground'>{member.email}</p>
                </div>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button className='ml-auto' variant={"secondary"} size={'icon'}>
                            <MoreVerticalIcon className='size-4 text-muted-foreground'/>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent side='bottom' align='end'>

                        <DropdownMenuItem 
                         disabled={isUpdatingMember}
                         onClick={()=> handleUpdateMember(member.$id, MemberRole.ADMIN)}   
                        className='font-medium'>
                            Set As Admin
                        </DropdownMenuItem>
                         <DropdownMenuItem 
                         disabled={isUpdatingMember}
                         onClick={()=> handleUpdateMember(member.$id, MemberRole.MEMBER)}   
                         className='font-medium'>
                            Set As Member
                        </DropdownMenuItem>
                         <DropdownMenuItem
                            disabled={isDeletingMember}
                            onClick={()=>handleDeleteMember(member.$id)}
                          className='font-medium text-amber-700'
                          >
                            Remove {member.name}
                        </DropdownMenuItem>

                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
            ))
           }
        </CardContent>
    </Card>
  )
}

export default MemberList