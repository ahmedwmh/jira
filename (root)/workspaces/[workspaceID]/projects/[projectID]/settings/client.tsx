'use client';

import { useGetProjects } from '@/featured/projects/api/use-get-projects';
import { useProjectId } from '@/featured/projects/hooks/use-Project-ID'
import { useWorkspaceID } from '@/featured/workspaces/hook/use-workspace-id';
import React from 'react';
import UpdateProjectsForm from '@/featured/projects/components/update_projects_form';
import { getProject } from '@/featured/projects/actions';
import LoadingPage from '@/app/loading';
import ErrorPage from '@/app/error';

 function ProjectIdSettingsCLient({initialData}) {
  const workspaceId =  useWorkspaceID();
  const {data:projects, isLoading, error} = useGetProjects({workspaceId});

  if(isLoading){
    return <LoadingPage />
  }

  if(error || !initialData){
    return <ErrorPage />
  }

  return (
    <UpdateProjectsForm  initialValues={initialData}/>
  )
}

export default ProjectIdSettingsCLient