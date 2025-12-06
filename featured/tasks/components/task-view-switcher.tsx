'use client';

import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Loader, PlusIcon } from 'lucide-react'
import React from 'react'
import { useCreateTaskModel } from '../hooks/use-create-task-modal'

interface Props {
    hideProjectFilter?:boolean
}

function TaskViewSwitcher({hideProjectFilter}:Props) {

    const isLoadingTasks = false;

    const {open} =  useCreateTaskModel()

  return (
   <Tabs className='flex-1 w-full border rounded-lg' >
        <div className='h-full flex flex-col overflow-auto p-4'>
            <div className='flex flex-col gap-y-2 lg:flex-row justify-between items-center'>
                   <TabsList className='w-full lg:w-auto'>
                     <TabsTrigger value='table' className='h-8 w-full lg:w-auto'>
                            Table
                    </TabsTrigger>
                    <TabsTrigger value='kanban' className='h-8 w-full lg:w-auto'>
                            Kanban
                    </TabsTrigger>
                    <TabsTrigger value='calendar' className='h-8 w-full lg:w-auto'>
                            Calendar
                    </TabsTrigger>
                   </TabsList>

                   <Button 
                   onClick={open}
                   size={'sm'} 
                   className='w-full lg:w-auto'>
                        <PlusIcon />
                        New
                   </Button>
            </div>

            <Separator className='my-4'/>
            DataFilters

            <Separator className='my-4'/>

            {
                isLoadingTasks ? 
                
                (
                    <div className='w-full border rounded-lg h-[200px] flex flex-col items-center justify-center'>
                        <Loader className='size-5 animate-spin text-muted'/>
                    </div>
                ) : (

                    <>

                        <TabsContent value='table'>table</TabsContent>
                        <TabsContent value='kanban'>kanban</TabsContent>
                        <TabsContent value='calendar'>calendar</TabsContent>
                    

                    </>

                )
            }



        </div>

   </Tabs>
  )
}

export default TaskViewSwitcher