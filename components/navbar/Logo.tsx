import Link from 'next/link';
import { Button } from '../ui/button';
import React from 'react';
import { VscCode } from "react-icons/vsc";

function Logo() {
  return (
    <Button
      size='icon'
      nativeButton={false}
      render={<Link href='/' aria-label='Home' />}
    >
      <VscCode className='size-6' />
    </Button>
  );
}

export default Logo;