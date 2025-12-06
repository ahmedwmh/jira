"use client"

import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

interface Props {
  value : Date | undefined;
  onChange: (date:Date)=> void;
  className?:string;
  placeholder?:string;
}



export function DatePicker({value,onChange,className,placeholder ="Select Date"}:Props) {
  

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn("w-full justify-start text-left font-normal px-3",!value && "text-muted-foreground",className)}
        >
          <CalendarIcon />
          {value ? format(value, "PPP") : <span>{placeholder}</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar 
        mode="single" 
        selected={value} 
        onSelect={(date)=>onChange(date as Date)} />
      </PopoverContent>
    </Popover>
  )
}