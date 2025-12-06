
"use client";

import { Avatar,AvatarFallback,AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { DropdownMenu,DropdownMenuContent,DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { useCurrent } from "../api/use_current";
import { useLogin } from "../api/use_login";
import { Loader, LogOut } from "lucide-react";
import { DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu";
import { Span } from "next/dist/trace";
import { Separator } from "@/components/ui/separator";
import { useLogOut } from "../api/use_logOut";


function UserButton() {
    const {data:user , isLoading} = useCurrent();
    const {mutate:logout} = useLogOut();

    if(isLoading){
        return <div className="size-10 rounded-full flex items-center justify-center bg-neutral-200 border-neutral-300">

            <Loader className="size-4 animate-spin text-muted-foreground"/>
        </div>
    }

    if(!user){
        return null;
    }

    const {name,email} = user;

    const avatarFallBack = 
                name ? name.charAt(0).toUpperCase()
                :
                email ? email.charAt(0).toUpperCase() : "U";




  return (
    <DropdownMenu modal={false}>
        <DropdownMenuTrigger className="outline-none flex  items-center gap-2 relative cursor-pointer">
            <Avatar className="size-10   hover:opacity-75 transition border border-neutral-300">
                <AvatarFallback className="bg-neutral-200 font-medium text-neutral-500 flex items-center justify-center">
                    {avatarFallBack}
                </AvatarFallback>
             </Avatar>

              
             
        </DropdownMenuTrigger>

        <DropdownMenuContent className="w-60" align="end" side="bottom" sideOffset={10}>
            <div className="flex flex-col items-center justify-center gap-2 px-2.5 py-4">
                <h1 className="text-xl font-medium">{name}</h1>
                <p className="text-sm text-neutral-500">{email}</p>
                <Separator className="mb-2"/>

                <Button variant={'destructive'} className="w-full" onClick={()=>logout()}>
                    <LogOut  className="size-4"/>
                    LogOut
                </Button>
            </div>
        </DropdownMenuContent>
    </DropdownMenu>
    
  )
}

export default UserButton