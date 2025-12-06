import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import React from 'react'

interface Props {
    imageUrl?:string,
    name:string,
    className?:string
}

function WorkspaceAvatar({imageUrl,name,className}:Props) {

  if(imageUrl){
    return (
        <div className={cn("size-8 relative rounded-md overflow-hidden",className)}>
            <Image src={imageUrl} alt={name} fill className='object-cover' />
        </div>
    )
  }

  return (
    <Avatar className={cn("size-8 rounded-md",className)}>
        <AvatarFallback className='text-white bg-blue-600 font-semibold text-lg'>
            {name[0]}
        </AvatarFallback>
    </Avatar>
  )
}

export default WorkspaceAvatar