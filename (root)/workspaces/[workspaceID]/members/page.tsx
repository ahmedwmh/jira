import { getCurrent } from '@/featured/auth/actions'
import MemberList from '@/featured/members/components/memberList';
import { redirect } from 'next/navigation';

import React from 'react'

async function WorkspaceIdMembersPage() {
    const user = await getCurrent();
    if(!user) redirect("/sign-in");

  return (
    <div className='w-full lg:max-w-xl'>
        <MemberList />
    </div>
  )
}

export default WorkspaceIdMembersPage