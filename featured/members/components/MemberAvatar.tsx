
import { Avatar } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { AvatarFallback } from '@radix-ui/react-avatar';
import React from 'react'


interface Props {
    name:string;
    className?:string,
    fallbackClassName ?:string
}

function MemberAvatar({name,className,fallbackClassName}:Props) {
  return (
    <Avatar className={cn("size-5 transition border border-neutral-300 rounded-full flex items-center justify-center",className)}>
        <AvatarFallback className={cn("font-medium text-neutral-500 flex items-center justify-center",fallbackClassName)}>
            {name.charAt(0).toUpperCase()}
        </AvatarFallback>
    </Avatar>
  )
}

export default MemberAvatar