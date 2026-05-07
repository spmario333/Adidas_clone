"use client"
import Image from 'next/image'
import useEmblaCarousel from 'embla-carousel-react';

const select = [
    {
        ruta: '/16.jpg',
        title: 'The Complete History of adidas World Cup Match Balls ',
        desc: 'Join us as we chart the evolution of every adidas World Cup match ball, from the iconic Telstar to the 2026 boundary-pushing Trionda. '

    },
    {
        ruta: '/17.jpg',
        title: 'The Complete History of adidas World Cup Match Balls ',
        desc: 'Join us as we chart the evolution of every adidas World Cup match ball, from the iconic Telstar to the 2026 boundary-pushing Trionda. '

    },
    {
        ruta: '/18.jpg',
        title: 'The Complete History of adidas World Cup Match Balls ',
        desc: 'Join us as we chart the evolution of every adidas World Cup match ball, from the iconic Telstar to the 2026 boundary-pushing Trionda. '

    },
    {
        ruta: '/19.jpg',
        title: 'The Complete History of adidas World Cup Match Balls ',
        desc: 'Join us as we chart the evolution of every adidas World Cup match ball, from the iconic Telstar to the 2026 boundary-pushing Trionda. '

    },
    {
        ruta: '/20.jpg',
        title: 'The Complete History of adidas World Cup Match Balls ',
        desc: 'Join us as we chart the evolution of every adidas World Cup match ball, from the iconic Telstar to the 2026 boundary-pushing Trionda. '
    },
    {
        ruta: '/21.jpg',
        title: 'The Complete History of adidas World Cup Match Balls ',
        desc: 'Join us as we chart the evolution of every adidas World Cup match ball, from the iconic Telstar to the 2026 boundary-pushing Trionda. '
    },
    {
        ruta: '/22.jpg',
        title: 'The Complete History of adidas World Cup Match Balls ',
        desc: 'Join us as we chart the evolution of every adidas World Cup match ball, from the iconic Telstar to the 2026 boundary-pushing Trionda. '
    },
    {
        ruta: '/23.jpg',
        title: 'The Complete History of adidas World Cup Match Balls ',
        desc: 'Join us as we chart the evolution of every adidas World Cup match ball, from the iconic Telstar to the 2026 boundary-pushing Trionda. '
    },
    {
        ruta: '/24.jpg',
        title: 'The Complete History of adidas World Cup Match Balls ',
        desc: 'Join us as we chart the evolution of every adidas World Cup match ball, from the iconic Telstar to the 2026 boundary-pushing Trionda. '
    },
    {
        ruta: '/25.jpg',
        title: 'The Complete History of adidas World Cup Match Balls ',
        desc: 'Join us as we chart the evolution of every adidas World Cup match ball, from the iconic Telstar to the 2026 boundary-pushing Trionda. '
    },

]


export const RelatedResources = () => {

    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, align: 'start', slidesToScroll: 1 });

    return (
        <div className="relative mx-[8%] mt-8 mb-16">
            {/* Viewport */}
            <h3 className='text-gray-950 font-bold text-3xl '>RELATED RESOURCES</h3>
            <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex">   {/* container */}
                    {select.map((item) => (
                        <div
                            key={item.ruta}
                            className="shrink-0 w-1/4 px-1.5" // ancho fijo para cada slide
                        >
                            <Image
                                src={item.ruta}
                                alt={item.title}
                                width={400}
                                height={400}
                                className="object-cover object-center w-full h-2/3  aspect-square"
                                loading='lazy'
                            />
                            <div className='ml-5 -mt-5 bg-white p-5 relative '>
                                <h2 className="text-gray-950 font-bold ">
                                    {item.title}
                                </h2>

                                <p className="text-gray-950 text-[14px] ">{item.desc}</p>

                            </div>
                        </div>
                    ))}
                </div>
                <button
                    onClick={() => emblaApi?.scrollPrev()}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 bg-white p-2 border shadow-md text-gray-950 hover:bg-gray-100"
                >
                    ←
                </button>
                <button
                    onClick={() => emblaApi?.scrollNext()}
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 bg-white p-2 border shadow-md text-gray-950 hover:bg-gray-100"
                >
                    →
                </button>
            </div>


        </div>
    )
}






