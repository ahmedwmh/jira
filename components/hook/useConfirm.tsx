import { useState } from "react"
import ResponsiveModal from "../global/responsive-modal"
import { Button, type ButtonProps } from "../ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import type {JSX} from 'react';



export const useConfirem = (
    title:string,
    message:string,
    varient: ButtonProps["variant"] = "primary"
):[()=>JSX.Element,()=> Promise<unknown>]=>{

    const [promise,setPromise] = useState<{resolve:(value:boolean)=> void} | null>(null);

    const confirm = ()=>{
        return new Promise((resolve)=>{
            setPromise({resolve});
        })
    }

    const handelClose = ()=>{
        setPromise(null);
    }

    const handleConfirm = ()=>{
        promise?.resolve(true);
        handelClose();
    }

    const handleCancel = ()=>{
        promise?.resolve(false);
        handelClose();
    }


    const ConfiremDialog = ()=>(
         <ResponsiveModal open={promise !== null} onOpenChange={handelClose}>
            <Card className="w-full h-full border-none shadow-none">
                <CardContent className="pt-8">
                    <CardHeader className="p-0">
                        <CardTitle>{title}</CardTitle>
                        <CardDescription>{message}</CardDescription>
                    </CardHeader>
                    <div className="pt-4 w-full flex flex-col gap-y-2 lg:flex-row gap-x-2 items-center justify-end">
                        <Button onClick={handleCancel} variant={'outline'} className="w-full lg:w-auto">
                            Cancel
                        </Button>
                        <Button variant={varient} onClick={handleConfirm} className="w-full lg:w-auto">
                            Confirm
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </ResponsiveModal>
    );


    return [ConfiremDialog,confirm]
}