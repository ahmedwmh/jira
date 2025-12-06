'use client';

import ResponsiveModal from '@/components/global/responsive-modal'
import React from 'react'
import { useCreateTaskModel } from '../hooks/use-create-task-modal';
import CreateTaskForm from './create-task-form';
import CreateTaskWrapper from './create-task-wrapper';



function CreateTaskModal() {
  const {isOpen,close,setIsOpen} = useCreateTaskModel();
  return (
    <ResponsiveModal open={isOpen} onOpenChange={setIsOpen}>
       <CreateTaskWrapper onCancel={close}/>
    </ResponsiveModal>
  )
}

export default CreateTaskModal