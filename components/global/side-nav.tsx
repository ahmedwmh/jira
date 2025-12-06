import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { Separator } from '../ui/separator'
import Navigation from '../nav/navigation'
import WorkspaceSwitcher from '@/featured/workspaces/components/workspaceSwitcher'
import Projects from '@/featured/projects/components/projects'

function SideNav() {
  return (
    <aside className='h-full bg-neutral-900 p-4 w-full'>
      <Link href={'/'} >
        <Image className='pt-6' src={'/logo.svg'} alt='logo' width={100} height={48} />
      </Link>

      <Separator className='my-8'/>

      <WorkspaceSwitcher />

      <Separator className='my-8'/>

      <Navigation />
      <Separator  className='my-8'/>
      <Projects />
    </aside>
  )
}

export default SideNav