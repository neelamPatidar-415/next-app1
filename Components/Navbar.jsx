import Link from 'next/link';
import React from 'react';

function Navbar() {
  return (
    <div className='flex m-5 justify-between items-center'>
        <h1>Navbar</h1>
        <div className='flex gap-5'>
            <Link href='/'>Home</Link>
            <Link href='/about'>About</Link>
            <Link href='/contact'>Contact</Link>
            <Link href='/products'>Products</Link>
        </div>
    </div>
  );
}

export default Navbar;
