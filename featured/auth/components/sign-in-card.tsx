'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
// icons
import {FcGoogle} from 'react-icons/fc';
import {FaGithub} from 'react-icons/fa';


import Link from 'next/link';

// shadCn
import { Input } from '@/components/ui/input';

// schema zod
import { signInZodValidation } from '@/utils/formSchema';

// form
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { useLogin } from '../api/use_login';
import { log } from 'console';
import { Loader2 } from 'lucide-react';

function SignInCard() {

  const form = useForm<z.infer <typeof signInZodValidation>>({
     resolver:zodResolver(signInZodValidation),
      defaultValues: {
      email:"",
      password:"",
    }
  });


  const {mutate, isPending} = useLogin();



  
  const onSubmit = (values: z.infer<typeof signInZodValidation>)=>{
      mutate({json: values});
      // send data to our database
  }


  return (
    <Card className='w-full h-full md:w-[490px] border-none shadow-none'>
        <CardHeader className='flex items-center justify-center text-center p-7'>
            <CardTitle className='text-2xl'>
              Welcome Back !
            </CardTitle>
            {/* <div className='px-7'>
              ....
            </div> */}
        </CardHeader>

        <CardContent className='p-7'>
            <Form {...form}>
                  <form 
                  className='space-y-4' 
                  onSubmit={form.handleSubmit(onSubmit)}
                  action=""
                  >
                        <FormField
                          name="email"
                          control={form.control}
                          render = {({field})=>(
                            <FormItem>
                                <FormControl>
                                    <Input {...field} type='email' placeholder='email'/>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                          )}
                        >
                           
                        </FormField>
                        
                        <FormField
                          name="password"
                          control={form.control}
                          render = {({field})=>(
                            <FormItem>
                                <FormControl>
                                    <Input {...field} type='password' placeholder='password'/>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                          )}
                        >
                           
                        </FormField>

                        <Button disabled={isPending} size={'lg'} className='w-full'>
                          {
                            isPending 
                            ? 
                            <>
                              <Loader2  className='w-4 h-4 animate-spin'/>
                              Loading ...
                            </> : "Login"
                          }
                        </Button>
                  </form>
            </Form>
        </CardContent>

        
        <CardContent className='p-6 flex flex-col gap-4'>
          <Button 
          variant={'secondary'}
          size={'lg'}
          className='w-full'
          >
             <FcGoogle  />
             Login with Google
          </Button>
          <Button 
          variant={'outline'}
          size={'lg'}
          className='w-full'
          >
             <FaGithub  />
             Login with Github
          </Button>
        </CardContent>
       

        <CardContent>
          <p className='flex gap-x-1 justify-center '>
            Dont't have an Account ? 
            <Link href={'/sign-up'} >
              <span className='text-blue-500 underline'>
                  Sign up
              </span>
            </Link>
          </p>
        </CardContent>


    </Card>
  )
}

export default SignInCard