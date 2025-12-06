import { Button } from '@/components/ui/button'
import { getProject } from '@/featured/projects/actions'
import ProjectAvatar from '@/featured/projects/components/project-avatar'
import TaskViewSwitcher from '@/featured/tasks/components/task-view-switcher'
import { PencilIcon } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

async function ProjectDetailsPage({params}:{params:Promise<{projectID:string}>}) {
  const {projectID} = await params;
  const initialData = await getProject({projectID:projectID});
  console.log(initialData)
  return (

    <div className='flex flex-col gap-y-4'>
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-x-2'>
          <ProjectAvatar name={initialData?.name || ''} image={initialData?.ImgUrl || ''} />
          <p className='text-lg font-semibold'>{initialData?.name}</p>
        </div>

        <div>
          <Button variant={'secondary'} size={'sm'} asChild>
              <Link href={`/workspaces/${initialData?.workspace_id}/projects/${projectID}/settings`}>
                <PencilIcon className='size-4 mr-2' />
                Edit
              </Link>
          </Button>
        </div>
      </div>

      <TaskViewSwitcher />
    </div>
  )
}

export default ProjectDetailsPage