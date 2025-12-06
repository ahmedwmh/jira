
'use client';
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import z from "zod";
import { updateProjectSchema } from "../schema";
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
import { CopyIcon, ImageIcon, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useRef } from "react";
import { ProjectTypes } from "../types";
import { useConfirem } from "@/components/hook/useConfirm";

import { toast } from "sonner";
import { useUpdateProject } from "../api/use-update-project";
import { useDeleteProject } from "../api/use-delete-project";


interface Props{
    onCancel?:()=> void;
    initialValues:ProjectTypes,
}



function UpdateProjectsForm({onCancel,initialValues}:Props) {

    const router = useRouter();
    const [DeleteDialog,ConfirmDialog] =  useConfirem(
      "Delete Workspace",
      "This action cannot be undone.",
      "destructive"
    );



    const {mutate,isPending} = useUpdateProject();
    const {mutate:deleteProject,isPending:isDeletingProject} = useDeleteProject();

    const form = useForm<z.infer<typeof updateProjectSchema>>({
        resolver:zodResolver(updateProjectSchema),
        defaultValues: {
            ...initialValues,
            ImgUrl: initialValues.ImgUrl ?? ""
        }
    });

    const inputRef = useRef<HTMLInputElement>(null);

    const handelImageChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
      const file = e.target.files?.[0];

      if(file){
        form.setValue("ImgUrl", file);
      }
    }


    const handleDelete = async ()=>{
      const ok = await ConfirmDialog();
      if(!ok) return ;

      console.log('deleted ....');

      deleteProject({
        param:{projectID:initialValues.$id}
      },{
        onSuccess: ()=>{
          window.location.href = '/';
        }
      })

    }


    const onSubmit = (values: z.infer<typeof updateProjectSchema>)=>{

      const finalValues = {
        ...values,
        imageURL: values.ImgUrl instanceof File ? values.ImgUrl : ""
      }

      console.log(finalValues);
      
        mutate({
          form:finalValues,
          param:{projectID:initialValues.$id}
        } , {
          onSuccess : ({data})=>{
            form.reset();
            router.push(`/workspaces/${data.$id}`)
          }
        })
    }


    


  return (
   <div className="flex flex-col gap-y-4">
    <DeleteDialog />
   
    {/* EDIT Project */}
     <Card className="w-full h-full border-none shadow-none">
        <CardHeader className="flex p-7">
                    <CardTitle className="text-xl font-bold">
                       {initialValues.name}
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
                        
                    <div className="flex flex-col gap-y-4">
                        <FormField
                          name="name"
                          control={form.control}
                          render = {({field})=>(
                            <FormItem>
                                <FormLabel>
                                    WorkSpace 
                                </FormLabel>
                                <FormControl>
                                    <Input {...field} type='text' placeholder='Enter Your WorkSpace'/>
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
                                      <p className="text-sm">Workspace Icon</p>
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

                            <Button disabled={isPending} size={'lg'} >
                          {
                            isPending 
                            ? 
                            <>
                              <Loader2  className='w-4 h-4 animate-spin'/>
                              Loading ...
                            </> : "Save Changes"
                          }
                            </Button>
                        </div>
                  </form>
            </Form>
        </CardContent>

    </Card>
   

    {/* Delete Project */}
   <Card className="w-full h-full border-none shadow-none">
          <CardContent className="p-7">
            <div className="flex flex-col">
                          <h3 className="font-bold">Danger Zone</h3>
                          <p>
                             Deleting a Project is irreversible and will remove all associated data
                          </p>
                          <Button onClick={handleDelete}   variant={"destructive"} className="mt-6 w-fit ml-auto" size={'sm'} type="button" disabled={isDeletingProject}>
                             Delete Project
                          </Button>
            </div>

          </CardContent>
    </Card>

   </div>
  )
}

export default UpdateProjectsForm