'use client'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import React from 'react'

function page() {
  return (
    <div className='flex flex-col gap-7'>
      Details of products 
      <Link href='/products/Product-1'>Product 1</Link>
      <Link href='/products/Product-2'>Product 2</Link>
      <Link href='/products/Product-3'>Product 3</Link>
    </div>
  )
}

export default page
