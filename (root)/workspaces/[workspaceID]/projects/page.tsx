import { getCurrent } from '@/featured/auth/actions'
import { redirect } from 'next/navigation';
import React from 'react'
import ProjectDetailsPage from './[projectID]/page';

async function ProjectPage() {
    const user = await getCurrent();
    if(!user) return redirect("/sign-in");
    
  return (
    <ProjectDetailsPage />
    // code
  )
}

export default ProjectPage