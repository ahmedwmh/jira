
'use client';
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCreateProject } from "../api/use-create-project";
import { useForm } from "react-hook-form";
import z from "zod";
import { createProjectSchema } from "../schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { ImageIcon, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useRef } from "react";
import { useWorkspaceID } from "@/featured/workspaces/hook/use-workspace-id";
import { toast } from "sonner";


interface Props{
    onCancel?:()=> void;
}



function CreateProjectForm({onCancel}:Props) {
    const workspaceId = useWorkspaceID();
    const router = useRouter();

    const {mutate,isPending} = useCreateProject();

    const formSchema = createProjectSchema.omit({workspace_id:true});

    const form = useForm<z.infer<typeof formSchema>>({
        resolver:zodResolver(formSchema),
        defaultValues: {
            name:""
        }
    });

    const inputRef = useRef<HTMLInputElement>(null);

    const handelImageChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
      const file = e.target.files?.[0];

      if(file){
        form.setValue("ImgUrl", file);
      }
    }

    const onSubmit = (values: z.infer<typeof formSchema>)=>{
      
      if (!workspaceId) {
        toast.error("Please select a workspace first");
        return;
      }

      console.log("Submit projects")

      const finalValues = {
        ...values,
        workspace_id:workspaceId,
        ImgUrl: values.ImgUrl instanceof File ? values.ImgUrl : ""
      }

      
      
        mutate({form:finalValues} , {
          onSuccess : ({data})=>{
            form.reset();
            router.push(`/workspaces/${workspaceId}`)
          }
        })
    }


  return (
    <Card className="w-full h-full border-none shadow-none">
        <CardHeader className="flex p-7">
                    <CardTitle className="text-xl font-bold">
                        Create a New Project
                    </CardTitle>
        </CardHeader>
        <Separator className=""/>

        <CardContent>
             <Form {...form}>
                  <form 
                  className='space-y-4' 
                  onSubmit={form.handleSubmit(onSubmit)}
                  action=""
                  >
                        {/* ✅ Show warning if no workspace selected */}
                        {!workspaceId && (
                          <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-200 rounded-md text-sm">
                            Please select a workspace first to create a project
                          </div>
                        )}
                        
                    <div className="flex flex-col gap-y-4">
                        <FormField
                          name="name"
                          control={form.control}
                          render = {({field})=>(
                            <FormItem>
                                <FormLabel>
                                    Project 
                                </FormLabel>
                                <FormControl>
                                    <Input {...field} type='text' placeholder='Enter Your Project'/>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                          )}
                        >
                           
                        </FormField>   

                        <FormField
                          control={form.control}
                          name="ImgUrl"
                          render={({field})=>(
                            <div className="flex flex-col gap-y-2">
                                <div className="flex items-center gap-x-5">
                                    {
                                      field.value ? 
                                      (
                                            <div className="size-[72px] relative rounded-md overflow-hidden">
                                              <Image 
                                              fill
                                              src={
                                                field.value instanceof File ? 
                                                    URL.createObjectURL(field.value) : field.value
                                                }
                                              alt="Logo"
                                              className="object-cover"
                                             
                                              />
                                            </div>
                                      
                                      ) 
                                      
                                      : (
                                      
                                          <Avatar className="size-[72px]">
                                              <AvatarFallback>
                                                <ImageIcon className="size-[20] text-neutral-400"/>
                                              </AvatarFallback>
                                          </Avatar>
                                    
                                        )
                                  }

                                  <div className="flex flex-col gap-y-2">
                                      <p className="text-sm">Project Icon</p>
                                      <p className="text-xs text-muted-foreground">
                                        JPG, PNG, SVG, JPEG, GIF
                                      </p>

                                      <input 
                                      className="hidden"
                                      type="file"
                                      ref={inputRef}
                                      onChange={handelImageChange}
                                      disabled={isPending}
                                      />

                                      {
                                        field.value ? 
                                        (
                                            <Button 
                                              type="button"
                                              disabled={isPending}
                                              variant={'destructive'}
                                              size={'xs'}
                                              className="w-fit mt-2"
                                              onClick={()=>{
                                                field.onChange(null);
                                                if(inputRef.current){
                                                  inputRef.current.value = ""
                                                }
                                          
                                              }}
                                            >
                                              Remove Image
                                              </Button>
                                        ) 
                                        
                                        : 
                                        (
                                        
                                          <Button
                                            type="button"
                                            disabled={isPending}
                                            variant={'outline'}
                                            size={'xs'}
                                            className="w-fit mt-2"
                                            onClick={()=>inputRef.current?.click()}
                                          >
                                            Upload Image
                                          </Button>
                                        
                                        )

                                      }

                                  </div>
                                </div>
                            </div>
                          )}
                        >
                        </FormField> 
                    </div>    
                        <div className="py-2"></div>
                        <div className="flex items-center justify-between">
                            <Button 
                            type="button"
                            variant={'secondary'}
                            onClick={onCancel}
                            disabled={isPending} 
                            className={cn(!onCancel && "invisible")}
                             >
                          {
                            isPending 
                            ? 
                            <>
                              <Loader2  className='w-4 h-4 animate-spin'/>
                              Loading ...
                            </> : "Cancel"
                          }
                            </Button>

                            <Button disabled={isPending || !workspaceId} size={'lg'} >
                          {
                            isPending 
                            ? 
                            <>
                              <Loader2  className='w-4 h-4 animate-spin'/>
                              Loading ...
                            </> : "Create New Project"
                          }
                            </Button>
                        </div>
                  </form>
            </Form>
        </CardContent>

    </Card>
  )
}

export default CreateProjectForm