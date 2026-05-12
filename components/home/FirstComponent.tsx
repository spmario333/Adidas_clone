import { MoveRight } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

export const FirstComponent = () => {
    return (
        <div>
            <div className="bg-gray-950">
                <p className="text-white text-center p-2 uppercase text-sm font-bold cursor-pointer">
                    FREE STANDARD SHIPPING WITH ADICLUB
                </p>
            </div>

            <div className="flex relative h-[95vh]">
                <Image
                    src="/fondo.jpg"
                    fill
                    className=" -z-10"
                    alt="Fondo" />

                <div className="flex flex-col justify-end mx-[8%] w-full py-[3%] gap-4">
                    <div className="flex flex-col gap-2">
                        <h3 className="bg-gray-50 text-zinc-950 w-fit font-bold p-1">2026 BOSTON MARATHON® COLLECTION</h3>
                        <p className="bg-gray-50 text-zinc-950 w-fit p-1 text-[14px]">Celebrating the world’s most iconic race day.</p>
                    </div>
                    <div className="gap-2 flex flex-row">
                        <button className="bg-gray-50 text-zinc-950 border gap-1 flex p-1">MEN <MoveRight /></button>
                        <button className="bg-gray-50 text-zinc-950 border gap-1 flex p-1">WOMEN <MoveRight /></button>

                    </div>
                </div>
            </div>
        </div>
    )
}
