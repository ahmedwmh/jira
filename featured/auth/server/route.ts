import { Hono } from 'hono'
import {zValidator} from '@hono/zod-validator';
import z from 'zod';
import { signInZodValidation } from '@/utils/formSchema';
import { signUpZodValidation } from '@/utils/formSchema';
import { createAdminClient } from '@/lib/server/appwrite';
import { ID } from 'node-appwrite';
import {deleteCookie, setCookie} from 'hono/cookie';
import { AUTH_COOKIE } from '@/utils/constants';
import { sessionMiddleware } from '@/lib/sessionMiddleware';


const valid_login = zValidator("json", signInZodValidation);
const valid_register = zValidator("json", signUpZodValidation);

const app = new Hono()


    .get('/current',sessionMiddleware,(c)=>{

        const user = c.get("user");
        return c.json({data:user});
    })
   .post('/login',valid_login ,async (c) => {
    const {email,password} = c.req.valid("json");
    const {account} = await createAdminClient();
    const session = await account.createEmailPasswordSession(email,password);

    setCookie(c,AUTH_COOKIE, session.secret,{
            path:"/",
            httpOnly:true,
            secure:true,
            sameSite:"strict",
            maxAge: 60 * 60 * 24 * 30
        });
    
    return c.json({email,password});    
    })
    .post("/register",valid_register, 
        
    async (c)=>{

        const {user_name,email,password} = c.req.valid("json");

        const {account} = await createAdminClient();
        await account.create(
            ID.unique(),
            email,
            password,
            user_name
        );

        const session = await account.createEmailPasswordSession(email,password);

        setCookie(c,AUTH_COOKIE, session.secret,{
            path:"/",
            httpOnly:true,
            secure:true,
            sameSite:"strict",
            maxAge: 60 * 60 * 24 * 30
        });

        return c.json({success:true});

    })
    .post("/logout",sessionMiddleware ,async (c)=>{
      
        const account = c.get("account");
        deleteCookie(c, AUTH_COOKIE);
        await account.deleteSession("current");
        return c.json({success:true});
    })

export default app