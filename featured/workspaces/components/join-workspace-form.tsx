'use client';
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import {useJoinWorkspace} from "../api/use-join-workspace"
import { useWorkspaceID } from "../hook/use-workspace-id"
import { useInviteCode } from "../hook/use_invite_code"

interface Props {
    initialValues: {
        name:string
    }
}

export const JoinWorkspaceForm = ({initialValues}:Props)=>{
    const router = useRouter();
    const {mutate,isPending} = useJoinWorkspace();
    const workspaceId = useWorkspaceID();
    const inviteCode = useInviteCode();

    const handleJoinWorkspace = ()=>{
        mutate({
            param:{workspaceId},
            json:{code:inviteCode}
        },
        {
            onSuccess:({data})=>{
                router.push(`/workspaces/${data.$id}`)
        }
        })
    }
    return (

        <Card className="">
                <CardHeader className="p-7">
                    <CardTitle>Join Workspace</CardTitle>
                     <CardDescription>
                        You&apos;ve  been invited to join <strong className="text-blue-300">{initialValues.name}</strong> Worksapce
                    </CardDescription>
                </CardHeader>

                <CardContent className="p-7">
                    <div className="flex flex-col lg:flex-row gap-2 items-center justify-between">
                            <Button 
                            variant={'secondary'} 
                            type="button" 
                            className="w-full lg:w-fit" 
                            size={'lg'}
                            disabled={isPending}
                            >
                                Cancel
                            </Button>
                            <Button
                            variant={'primary'} 
                            type="button" 
                            className="w-full lg:w-fit" 
                            size={'lg'}
                            disabled={isPending}
                            onClick={handleJoinWorkspace}
                            >
                                Join Workspace
                            </Button>
                    </div>
                </CardContent>
               

        </Card>

    )
}