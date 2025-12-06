
'use client';
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCreateWorkSpace } from "../api/use-create-workspaces";
import { useForm } from "react-hook-form";
import z from "zod";
import { createWorkSpaceSchema } from "../schema";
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


interface Props{
    onCancel?:()=> void;
}



function CreateWorkSpaceForm({onCancel}:Props) {

    const router = useRouter();

    const {mutate,isPending} = useCreateWorkSpace();

    const form = useForm<z.infer<typeof createWorkSpaceSchema>>({
        resolver:zodResolver(createWorkSpaceSchema),
        defaultValues: {
            name:""
        }
    });

    const inputRef = useRef<HTMLInputElement>(null);

    const handelImageChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
      const file = e.target.files?.[0];

      if(file){
        form.setValue("imageURL", file);
      }
    }

    const onSubmit = (values: z.infer<typeof createWorkSpaceSchema>)=>{

      const finalValues = {
        ...values,
        imageURL: values.imageURL instanceof File ? values.imageURL : ""
      }

      console.log(finalValues);
      
        mutate({form:finalValues} , {
          onSuccess : ({data})=>{
            form.reset();
            router.push(`/workspaces/${data.$id}`)
          }
        })
    }


  return (
    <Card className="w-full h-full border-none shadow-none">
        <CardHeader className="flex p-7">
                    <CardTitle className="text-xl font-bold">
                        Create a New WorkSpace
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
                          name="imageURL"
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
                            </> : "Create WorkSpace"
                          }
                            </Button>
                        </div>
                  </form>
            </Form>
        </CardContent>

    </Card>
  )
}

export default CreateWorkSpaceForm