import { PaymentStatus } from '@/app/components'
import { Providers } from '@/app/Providers'
import React from 'react'
import { Montserrat } from 'next/font/google'
import { SuggestedItem } from '@/app/components'

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
});



const page = () => {
  return (
    <Providers >
       <div className={montserrat.className} >
         <PaymentStatus/>
         <SuggestedItem/>
       </div>
    </Providers>
  )
}

export default page