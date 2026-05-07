import Link from 'next/link'
import React from 'react'

export const Offer = () => {
  return (
    <div className='flex text-gray-950 mx-[8%] mt-8 mb-16 px-1.5'>
      <div className='flex flex-col w-1/4'>
        <h3 className='font-bold mb-6'>FRESH LOOKS FOR SPRING</h3>
        <Link className='text-xs mb-6 hover:underline' href="#">Spring Clothes & Shoes</Link>
        <Link className='text-xs mb-6 hover:underline' href="#">Floral Shoes</Link>
        <Link className='text-xs mb-6 hover:underline' href="#">Skirts & Dresses</Link>
        <Link className='text-xs mb-6 hover:underline' href="#">Denim Jackets</Link>
        <Link className='text-xs mb-6 hover:underline' href="#">Sandals</Link>
      </div>
      <div className='flex flex-col w-1/4'>
        <h3 className='font-bold mb-6'>SOCCER MUST-HAVES</h3>
        <Link className='text-xs mb-6 hover:underline' href={"#"}>FIFA World Cup™ Streetwear</Link>
        <Link className='text-xs mb-6 hover:underline' href={"#"}>Custom Soccer Jerseys</Link>
        <Link className='text-xs mb-6 hover:underline' href={"#"}>Best Selling Soccer Jerseys</Link>
        <Link className='text-xs mb-6 hover:underline' href={"#"}>Predator Cleats</Link>
        <Link className='text-xs mb-6 hover:underline' href={"#"}>Soccer Jackets</Link>
      </div>
      <div className='flex flex-col w-1/4'>
        <h3 className='font-bold mb-6'>WARM-WEATHER TRAINING</h3>
        <Link className='text-xs mb-6 hover:underline' href={"#"}>Running Shorts</Link>
        <Link className='text-xs mb-6 hover:underline' href={"#"}>Race Day Shoes</Link>
        <Link className='text-xs mb-6 hover:underline' href={"#"}>Swim Clothes & Shoes</Link>
        <Link className='text-xs mb-6 hover:underline' href={"#"}>Volleyball Shorts</Link>
        <Link className='text-xs mb-6 hover:underline' href={"#"}>Golf Shorts</Link>
      </div>
      <div className='flex flex-col w-1/4'>
        <h3 className='font-bold mb-6'>STAND-OUT STYLES</h3>
        <Link className='text-xs mb-6 hover:underline' href={"#"}>Sportstyle Clothes and Shoes</Link>
        <Link className='text-xs mb-6 hover:underline' href={"#"}>Jeans</Link>
        <Link className='text-xs mb-6 hover:underline' href={"#"}>Animal Print Shoes</Link>
        <Link className='text-xs mb-6 hover:underline' href={"#"}>Denim Shorts</Link>
        <Link className='text-xs mb-6 hover:underline' href={"#"}>Low Profile Sneakers</Link>
      </div>

    </div>
  )
}
