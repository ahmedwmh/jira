'use client';

import { useWorkspaceID } from '@/featured/workspaces/hook/use-workspace-id';
import { cn } from '@/lib/utils'
import { SettingsIcon, UserIcon } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation';
import { it } from 'node:test';
import React from 'react'
import {GoCheckCircle, GoCheckCircleFill, GoHome, GoHomeFill} from 'react-icons/go'


const navigation = [
    {
       label:"Home",
       href:"/",
       icon:GoHome ,
       activeIcon:GoHomeFill
    },
    {
       label:"My Tasks",
       href:"/tasks",
       icon:GoCheckCircle,
       activeIcon:GoCheckCircleFill
    },
    {
       label:"Settings",
       href:"/settings",
       icon:SettingsIcon,
       activeIcon:SettingsIcon
    },
    {
       label:"Members",
       href:"/members",
       icon:UserIcon,
       activeIcon:UserIcon
    },
]


function Navigation() {
const pathname = usePathname();
const workspaceID = useWorkspaceID();
  return (
    <ul className='flex flex-col'>
        {navigation.map((item)=>{ 

            
           const hrefPath = item.href === '/' ? '' : item.href.replace(/^\//, '');
            const fullHref = `/workspaces/${workspaceID}${item.href === '/' ? '' : '/' + hrefPath}`;

            const nor_pathname = pathname.replace(/\/$/ , '');
            const nor_fullPath = fullHref.replace(/\/$/ , '');

            const isActive = nor_pathname === nor_fullPath || 
             (item.href !== "/" && nor_pathname.startsWith(nor_fullPath + "/") )
             ||
             (item.href === '/' && nor_pathname === `/workspaces/${workspaceID}`)

            
             const Icon = isActive ? item.activeIcon : item.icon;
             

            return (
                <Link key={item.href} href={fullHref}>
                    <div className={cn(
                        "flex items-center gap-2.5 p-2.5 rounded-md font-medium hover:text-primary transition text-neutral-500",
                        isActive && "bg-blue-600 shadow-sm hover:opacity-100 text-white")}>
                       <Icon  className={cn("size-5 text-neutral-500", isActive && "text-white")}/> 
                       {item.label}
                    </div>
                </Link>
            )
        })}
    </ul>
  )
}

export default Navigation