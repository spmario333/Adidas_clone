import { MoveRight } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

export const PrimeCard = () => {
  return (
    <div className='bg-blue-600 text-white flex flex-col items-center justify-center gap-4 py-8'>
        <Image
        className='brightness-0 invert w-1/12 h-auto'
        width={400}
        height={400}
        src="/Amazon_Prime-Logo.wine.svg"  
        loading='lazy'
        alt='Prime Amazon Logo'      
        />
        <p className='text-xs'>FAST, FREE DELIVERY​</p>
        
        <button className='cursor-pointer flex border bg-white text-gray-950 px-6 py-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.9)] transition-all hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.25)] hover:translate-x-0.5 hover:translate-y-0.5'>SHOP NOW <MoveRight /></button>
    </div>
  )
}
