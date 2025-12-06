import { getCurrent } from '@/featured/auth/actions'
import { getWorkspace } from '@/featured/workspaces/actions';
import UpdateWorkSpaceForm from '@/featured/workspaces/components/update_workspace_form';
import { redirect } from "next/navigation";

import React from 'react'


interface Props {
    params:{
        workspaceID:string
    }
}

async function WorkspaceSettingsPage({params}:Props) {
    const user = await getCurrent();
    if(!user) redirect('/sign-in');

    const {workspaceID} = await params;
    const initialValues = await getWorkspace({workspaceID:workspaceID});

    if(!initialValues){
      redirect(`workspaces/${workspaceID}`)
    }
  return (
    <UpdateWorkSpaceForm initialValues={initialValues} />
  )
}

export default WorkspaceSettingsPage