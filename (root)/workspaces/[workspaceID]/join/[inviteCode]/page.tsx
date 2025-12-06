import { getCurrent } from '@/featured/auth/actions'
import { getWorkspaceInfo } from '@/featured/workspaces/actions';
import { JoinWorkspaceForm } from '@/featured/workspaces/components/join-workspace-form';

import { redirect } from 'next/navigation';
import React from 'react'


interface Props {
  params : {
    workspaceID:string,
    inviteCode:string
  }
}

async function WorkspaceIdJoinPage({params}:Props) {
  const user = await getCurrent();
  if(!user) redirect("/sign-in");
    const workspace = await getWorkspaceInfo({workspaceID:params.workspaceID});


  return (
    <JoinWorkspaceForm initialValues = {{name:workspace.name}} />
  )
}

export default WorkspaceIdJoinPage