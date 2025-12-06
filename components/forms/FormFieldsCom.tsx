import React from 'react'

import {Control,FieldPath,FieldValues} from 'react-hook-form';
import {
  FormField,
  FormItem,
  FormControl,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';

interface FormPropsFIelds<T extends FieldValues> {
    name : FieldPath<T>,
    type? : string,
    control : Control<T>,
    placeholder? : string,
}


function FormFieldsCom<T extends FieldValues>({name,type="text",control,placeholder}:FormPropsFIelds<T> ) {
  return (
    <FormField 
                  name={name}
                  control={control}
                  render={({field})=>(
                    <FormItem>
                      <FormControl>
                          <Input {...field} type={type} placeholder={placeholder} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
        />
  )
}

export default FormFieldsCom