
'use client';
import { useRouter } from "next/navigation";

import { useForm } from "react-hook-form";
import z from "zod";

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
import {  Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { DatePicker } from "@/components/ui/date-picker";
import { useWorkspaceID } from "@/featured/workspaces/hook/use-workspace-id";
import { useCreateTask } from "../api/use-create-task";
import { createTaskSchema } from "../schema";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import { TaskStatus } from "../types";




interface Props {
    onCancel : ()=> void ;
    projectOptions:{id:string,name:string, ImgUrl:string}[];
    memberOptions:{id:string,name:string}[];
}

function CreateTaskForm({onCancel,projectOptions,memberOptions}:Props) {
     const workspaceId = useWorkspaceID();

    const {mutate,isPending} = useCreateTask();

     const formSchema = createTaskSchema.omit({workspaces_id:true});

    const form = useForm<z.infer<typeof createTaskSchema>>({
        resolver:zodResolver(createTaskSchema),
        defaultValues: {
          workspaces_id:workspaceId,
        }
    });

    const onSubmit = (values: z.infer<typeof formSchema>)=>{
      mutate({json:{...values, workspaces_id:workspaceId}},{
          onSuccess: ()=> {
            form.reset();
            onCancel?.();
          }
      });
      
       
    }

  return (
      <Card className="w-full h-full border-none shadow-none">
        <CardHeader className="flex p-7">
                    <CardTitle className="text-xl font-bold">
                        Create a New Task
                    </CardTitle>
        </CardHeader>
        <Separator className=""/>

        <CardContent>
             <Form {...form}>
                  <form 
                  className='space-y-4' 
                  onSubmit={form.handleSubmit(onSubmit)}
                  
                  >
                        
                    <div className="flex flex-col gap-y-4">
                        <FormField
                          control={form.control}
                          name="name"
                          render = {({field})=>(
                            <FormItem>
                                <FormLabel>
                                  Task Name
                                </FormLabel>
                                <FormControl>
                                    <Input {...field} placeholder="task name" />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                          )}
                        >
                           
                        </FormField>   
                        <FormField
                        control={form.control}
                          name="dueDate"
                          render = {({field})=>(
                            <FormItem>
                                <FormLabel>
                                   Due Date
                                </FormLabel>
                                <FormControl>
                                    <DatePicker {...field}/>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                          )}
                        >
                           
                        </FormField>  

                        <FormField
                        control={form.control}
                          name="assignee_id"
                          render = {({field})=>(
                            <FormItem>
                                <FormLabel>
                                  Assignee
                                </FormLabel>
                                    <Select 
                                    defaultValue={field.value} 
                                    onValueChange={field.onChange}>
                                      <FormControl>
                                        <SelectTrigger>
                                          <SelectValue placeholder="Select Assignee" />
                                        </SelectTrigger>
                                      </FormControl>
                                      <FormMessage />
                                      <SelectContent>
                                        {memberOptions.map((member)=>{
                                          return (
                                            <SelectItem key={member.id} value={member.id}>{
                                              member.name
                                              }</SelectItem>
                                          )
                                        })}
                                      </SelectContent>
                                    </Select>
                                
                                
                            </FormItem>
                          )}
                        >
                           
                        </FormField>   
                        <FormField
                        control={form.control}
                          name="status"
                          render = {({field})=>(
                            <FormItem>
                                <FormLabel>
                                  Status
                                </FormLabel>
                                    <Select 
                                    defaultValue={field.value} 
                                    onValueChange={field.onChange}>
                                      <FormControl>
                                        <SelectTrigger>
                                          <SelectValue placeholder="Select Status" />
                                        </SelectTrigger>
                                      </FormControl>
                                      <FormMessage />
                                      <SelectContent>
                                        <SelectItem value={TaskStatus.BACKLOG}>
                                            BACKLOG
                                        </SelectItem>
                                         <SelectItem value={TaskStatus.TODO}>
                                            TODO
                                        </SelectItem>
                                        <SelectItem value={TaskStatus.IN_REVIEW}>
                                            IN_REVIEW
                                        </SelectItem>
                                        <SelectItem value={TaskStatus.IN_PROGRESS}>
                                            IN_PROGRESS
                                        </SelectItem>
                                         <SelectItem value={TaskStatus.DONE}>
                                            DONE
                                        </SelectItem>
                                      </SelectContent>
                                    </Select>
                                
                                
                            </FormItem>
                          )}
                        >
                           
                        </FormField> 


                         <FormField
                        control={form.control}
                          name="project_id"
                          render = {({field})=>(
                            <FormItem>
                                <FormLabel>
                                  Projects
                                </FormLabel>
                                    <Select 
                                    defaultValue={field.value} 
                                    onValueChange={field.onChange}>
                                      <FormControl>
                                        <SelectTrigger>
                                          <SelectValue placeholder="Select Project" />
                                        </SelectTrigger>
                                      </FormControl>
                                      <FormMessage />
                                      <SelectContent>

                                        {projectOptions.map((project)=>{
                                          return (
                                            <SelectItem key={project.id}  value={project.id}>
                                              {project.name}
                                            </SelectItem>
                                          )
                                        })}
                                        
                                      </SelectContent>
                                    </Select>
                                
                                
                            </FormItem>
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

export default CreateTaskForm