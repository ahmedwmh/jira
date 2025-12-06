

import { z } from 'zod';
import { TaskStatus } from './types';


export const createTaskSchema = z.object({

    name : z.string().trim().min(1,"Required"),
    status : z.enum(TaskStatus, "Required"),
    workspaces_id:z.string().trim().min(1,"Required"),
    project_id:z.string().trim().min(1,"Required"),
    assignee_id:z.string().trim().min(1,"Required"),
    dueDate: z.coerce.date(),
    description:z.string().optional(),

});

export const getTaskSchema = z.object({

    status : z.enum(TaskStatus).nullish(),
    workspaces_id:z.string(),
    project_id:z.string(),
    assignee_id:z.string().nullish(),
    dueDate: z.string(),
    search: z.string().nullish(),

})