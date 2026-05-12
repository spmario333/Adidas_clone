import Image from 'next/image'
import React from 'react'

const product = [
    {
        ruta: '/1.jpg',
        title: 'HYPERBOOST EDGE',
        desc: 'A reimagined running experience. Now in new colors.',

    },
    {
        ruta: '/2.jpg',
        title: 'ANTHONY EDWARDS 2',
        desc: "When you got aura like Ant, you don't shine, you glow.",

    },
    {
        ruta: '/3.jpg',
        title: 'PURECHILL',
        desc: 'For the moments before and after sport.',

    },
    {
        ruta: '/4.jpg',
        title: 'SPEZIAL',
        desc: 'From the field to the street.',

    },

]




export const CardProductHome = () => {
    return (
        <div className='bg-gray-50 mx-[8%] py-[4%]'>
            <div className='grid grid-cols-4 gap-3.5'>
                {product.map(p => (
                    <div key={p.ruta} className='bg-gray-50 text-gray-950 hover:border cursor-pointer'>


                            <Image
                                src={p.ruta}
                                loading='lazy'
                                width={600}
                                height={800}
                                alt={p.title}
                            />
                        <div className='m-2'>
                            <h4 className='font-bold uppercase pt-2'>{p.title}</h4>
                            <p className=' text-[14px]'>{p.desc}</p>
                            <button className='font-bold uppercase'>Shop</button>
                        </div>
                    </div>


                ))}
            </div>
        </div>
    )
}
