

import React from 'react'
import { VisuallyHidden} from "@radix-ui/react-visually-hidden"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import {Drawer,DrawerContent} from "@/components/ui/drawer";
import {useMedia} from 'react-use';

interface Props {
    children:React.ReactNode;
    open:boolean;
    onOpenChange: (open:boolean)=>void
}


function ResponsiveModal({children,open,onOpenChange}:Props) {

  const isDesktop = useMedia("(min-width: 1024px)", true);
  console.log(isDesktop);

  if(isDesktop){
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className='w-full  sm:max-w-lg p-0 border-none overflow-y-auto hide-scrollbar max-h-[85vh]'>
                <DialogTitle className='sr-only'>Modal</DialogTitle>
                <DialogDescription className='sr-only'>Model Content</DialogDescription>
                {children}
            </DialogContent>
        </Dialog>
    )
  }

  return (
      <Drawer open={open} onOpenChange={onOpenChange}>
        <DrawerContent>
           <VisuallyHidden>
            <DialogTitle className='sr-only'>Modal</DialogTitle>
            <DialogDescription className='sr-only'>Model Content</DialogDescription>
           </VisuallyHidden>
            <div className='overflow-y-auto hide-scrollbar max-h-[85vh]'>
                {children}
            </div>
        </DrawerContent>
      </Drawer>
  )
}

export default ResponsiveModal