import React from 'react';

import { redirect } from 'next/navigation';
import { auth } from '@/src/auth';

const page = async () => {
  const session = await auth();
  if (!session) {
    redirect('/auth');
  }
  return (
    <div className="flex flex-col h-full gap-4 justify-center items-center p-2 md:p-0">
      Home
    </div>
  );
};

export default page;
