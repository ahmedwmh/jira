'use client';

import ResponsiveModal from '@/components/global/responsive-modal'
import React from 'react'
import CreateWorkSpaceForm from './create_workspace_form'
import { useCreateWorkspaceModel } from '../hook/use-create-workspace-modal';

function CreateWorkspaceModal() {
    const {isOpen,close,setIsOpen} = useCreateWorkspaceModel();
  return (
    <ResponsiveModal open={isOpen} onOpenChange={setIsOpen}>
        <CreateWorkSpaceForm onCancel={close}/>
    </ResponsiveModal>
  )
}

export default CreateWorkspaceModal