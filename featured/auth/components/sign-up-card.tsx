'use client';

import React from 'react';

// shadCN
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from '@/components/ui/input';
// icons

// icons
import {FcGoogle} from 'react-icons/fc';
import {FaGithub} from 'react-icons/fa';

// next js
import Link from 'next/link';


// schema
import { signUpZodValidation } from '@/utils/formSchema';

// form
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import FormFieldsCom from '@/components/forms/FormFieldsCom';
import { useCreateNewAccount } from '../api/use_sign-up';
import { Loader2 } from 'lucide-react';

function SignUpCard() {



  const form  = useForm<z.infer<typeof signUpZodValidation>>({
    resolver : zodResolver(signUpZodValidation),
    defaultValues : {
      user_name: "",
      email: "",
      password: "",
    }
  });

  const {mutate,isPending} = useCreateNewAccount();

  const onSubmit = (values : z.infer<typeof signUpZodValidation>)=>{
    mutate({json:values})
  }



  return (
        <Card className='w-full h-full md:w-[490px] border-none shadow-none'>
        <CardHeader className='flex flex-col items-center justify-center text-center p-7'>
            <CardTitle className='text-2xl'>
              Sign Up
            </CardTitle>
            <CardDescription>
              By signing up, you agree to our{" "}
              <Link href='/privacy'>
                <span className='text-blue-400 underline'>Privacy Policy</span>
              </Link>
            </CardDescription>

        </CardHeader>

        <CardContent className='p-7'>
            <Form {...form}>
              <form className='space-y-4' onSubmit={form.handleSubmit(onSubmit)} action="">

                <FormFieldsCom 
                  name='user_name'
                  control={form.control}
                  type='text'
                  placeholder='User Name'
                />

                 <FormFieldsCom 
                  name='email'
                  control={form.control}
                  type='email'
                  placeholder='Email'
                />


                <FormFieldsCom 
                  name='password'
                  control={form.control}
                  type='password'
                  placeholder='Password'
                />


                 <Button disabled={isPending} size={'lg'} className='w-full'>
                          {
                            isPending 
                            ? 
                            <>
                              <Loader2  className='w-4 h-4 animate-spin'/>
                              Loading ...
                            </> : "Create New Account"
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

export default SignUpCard