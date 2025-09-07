'use client'
import { useParams } from 'next/navigation'
import React from 'react'

function page() {
    const params = useParams();
  return (
    <div>
      {params.productNo} Details
      <h1>here are details .......</h1>

    </div>
  )
}

export default page
