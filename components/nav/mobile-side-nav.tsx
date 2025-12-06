import React from 'react'
import {Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger} from '@/components/ui/sheet'
import { Button } from '../ui/button'
import { MenuIcon } from 'lucide-react'
import SideNav from '../global/side-nav'


function MobileNavMenu() {
  return (
    <Sheet>
        <SheetTrigger asChild> 
             <Button variant={'secondary'} className='lg:hidden'>
                <MenuIcon className='size-4 text-neutral-100'/>
             </Button>
        </SheetTrigger>
        <SheetContent side='left' className='p-0'>
            <SheetHeader>
                <SheetTitle className='sr-only'>Mobile Navigation</SheetTitle>
            </SheetHeader>
            <SideNav />
        </SheetContent>
    </Sheet>
  )
}

export default MobileNavMenu