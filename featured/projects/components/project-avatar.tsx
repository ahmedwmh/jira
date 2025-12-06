import { AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { Avatar } from '@radix-ui/react-avatar';
import Image from 'next/image';
import React from 'react'


interface Props {
    name: string;
    image?:string;
    className?:string;
    fallbackClassName?:string;
}

function ProjectAvatar({name,image,className,fallbackClassName}:Props) {

   if(image){
        return (
            <div className={cn("size-5 relative rounded-md overflow-hidden",className)}>
                <Image src={image} alt={name} fill className='object-cover' />
            </div>
        )
   } 

  return (
        <Avatar className={cn("size-5 rounded-md",fallbackClassName)}>
            <AvatarFallback>
                {name[0]}
            </AvatarFallback>
        </Avatar>
  )
}



export default ProjectAvatar