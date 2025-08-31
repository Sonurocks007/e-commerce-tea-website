import React from 'react'
import { Checkout } from '@/app/components'
import { Providers } from '@/app/Providers'
import {PopularProduct} from '@/app/components'
const page = () => {
  return (
    <Providers>
        <Checkout/>
        <PopularProduct/>
    </Providers>
  )
}

export default page