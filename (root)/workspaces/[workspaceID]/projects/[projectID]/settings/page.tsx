import React from 'react'
import ProjectIdSettingsCLient from './client'
import { getCurrent } from '@/featured/auth/actions'
import { redirect } from 'next/navigation';
import { useProjectId } from '@/featured/projects/hooks/use-Project-ID';
import { getProject } from '@/featured/projects/actions';

async function SettingsProjectPage({params}) {

    const user = await getCurrent();
    if(!user) redirect("/sign-in");

    
    const initialData = await getProject({projectID:params.projectID});


  return (
        <ProjectIdSettingsCLient initialData={initialData}/>
  )
}

export default SettingsProjectPage