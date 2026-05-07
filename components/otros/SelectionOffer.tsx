'use client'
import useEmblaCarousel from 'embla-carousel-react';
import Image from 'next/image';



const select = [
    {
        ruta: '/5.jpg',
        title: 'ARGENTINA',

    },
    {
        ruta: '/6.jpg',
        title: 'MEXICO',

    },
    {
        ruta: '/7.jpg',
        title: 'COLOMBIA',

    },
    {
        ruta: '/8.jpg',
        title: 'ALEMANIA',

    },
    {
        ruta: '/9.jpg',
        title: 'ESPAÑA',

    },
    {
        ruta: '/10.jpg',
        title: 'ITALIA',

    },
    {
        ruta: '/11.jpg',
        title: 'JAPON',

    },
    {
        ruta: '/12.jpg',
        title: 'BELGICA',

    },
    {
        ruta: '/13.jpg',
        title: 'SUECIA',

    },
    {
        ruta: '/14.jpg',
        title: 'CHILE',

    },
    {
        ruta: '/15.jpg',
        title: 'PERU',

    },

]


export const SelectionOffer = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, align: 'start', slidesToScroll: 6 });

  return (
    <div className="relative mx-[8%] mt-8 mb-16">
      {/* Viewport */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-2.5">   {/* container */}
          {select.map((item) => (
            <div
              key={item.title}
              className="shrink-0 w-[16%]" // ancho fijo para cada slide
            >
              <Image
                src={item.ruta}
                alt={item.title}
                width={400}
                height={400}
                className="object-cover w-full h-auto"
              />
              <h2 className="text-gray-950 text-center font-bold absolute top-[90%] -translate-y-1/2 translate-x-1/4 bg-gray-100 ">
                {item.title}
              </h2>
            </div>
          ))}
        </div>
      </div>

      {/* Botones */}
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
  );
};