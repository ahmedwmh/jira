


import UserButton from '@/featured/auth/components/user-button';
import React from 'react'
import MobileNavMenu from '../nav/mobile-side-nav';


const pathNameConfig = {
  "":{
    title:"Home Page",
    description:"this is our Dashboard !"
  },
  "tasks":{
    title:"My Tasks",
    description:"View all of your tasks here"
  },
  "projects":{
    title:"My Project",
    description:"Monitor all of your projects and tasks here"
  },

}

function Navbar() {
  
  return (
    <nav className='pt-4 px-6 flex items-center justify-between'>
      <div className='lg:flex flex-col hidden '>
        <h1>{pathNameConfig[''].title}</h1>
        <p>{pathNameConfig[''].description}</p>
      </div>
      <MobileNavMenu />
      <UserButton />
    </nav>
  )
}

export default Navbar;