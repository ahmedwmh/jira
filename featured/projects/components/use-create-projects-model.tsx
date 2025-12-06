'use client';

import ResponsiveModal from '@/components/global/responsive-modal'
import React from 'react'
import { useCreateProjectModel } from '../hooks/use-create-project-model';
import CreateProjectForm from './createProjectsForm';


function CreateProjectModal() {
    const {isOpen,close,setIsOpen} = useCreateProjectModel();
  return (
    <ResponsiveModal open={isOpen} onOpenChange={setIsOpen}>
        <CreateProjectForm onCancel={close}/>
    </ResponsiveModal>
  )
}

export default CreateProjectModal