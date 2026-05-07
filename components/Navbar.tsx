import { Handbag, Heart, Search, User } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export const Navbar = () => {
    return (
        <div className="grid grid-cols-[1fr_auto_1fr] bg-gray-50 text-black gap-4">
            <div className="justify-self-start">

                <Image
                    className="m-1.5 mix-blend-multiply cursor-pointer"
                    src="/images.png"
                    alt="Next.js logo"
                    width={120}
                    height={20}
                    priority
                />
            </div>

            <div className="flex flex-row gap-4 justify-self-center self-end ">
                <Link href={'#'} className="font-bold cursor-pointer pb-2.5 border-transparent border-b-2 hover:border-gray-950">MEN</Link>
                <Link href={'#'} className="font-bold cursor-pointer pb-2.5 border-transparent border-b-2 hover:border-gray-950">WOMEN</Link>
                <Link href={'#'} className="font-bold cursor-pointer pb-2.5 border-transparent border-b-2 hover:border-gray-950">KIDS</Link>
                <Link href={'#'} className='cursor-pointer pb-2.5 border-transparent border-b-2 hover:border-gray-950'>SALE</Link>
                <button className='cursor-pointer pb-2.5 border-transparent border-b-2 hover:border-gray-950'>SPORTS</button>
                <Link href={'#'} className='cursor-pointer pb-2.5 border-transparent border-b-2 hover:border-gray-950'>NEWS & TRENDIG</Link>
            </div>



            <div className="flex flex-col gap-2 text-xs w-2/3 justify-self-end items-end pr-[3%]">
                <div className="flex gap-2.25 w-max m-1.5">
                    <Link href='#' className='cursor-pointer hover:underline'>help</Link>
                    <Link href='#' className='cursor-pointer hover:underline'>orders and returns</Link>
                    <Link href='#' className='cursor-pointer hover:underline'>gift cards</Link>
                    <Link href='#' className='cursor-pointer hover:underline'>store finder</Link>
                    <button className='cursor-pointer hover:underline'>join adiClub</button>

                </div>
                <div className="flex flex-row">
                    <div className='flex m-1.5 bg-zinc-300 px-2.5'>
                        <input className='focus:outline-none focus:ring-0 h-8 ' placeholder="Search" type="text" />
                        <Search className='mt-1' />

                    </div>
                    <div className='flex m-1.5 gap-3 py-1'>
                        <User className='cursor-pointer' />
                        <Heart className='cursor-pointer' />
                        <Handbag className='cursor-pointer' />

                    </div>
                </div>
            </div>

        </div>
    )
}

