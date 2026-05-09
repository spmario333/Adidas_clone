import { MoveRight } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { FaFacebook } from 'react-icons/fa'
import { FaInstagram, FaPinterest, FaTiktok, FaTwitter, FaX, FaYoutube } from 'react-icons/fa6'

export const AboutUs = () => {
  return (
    <div className='bg-black'>
      <div className='flex bg-emerald-800 text-gray-50 items-center justify-center py-10 gap-8'>
        <h1 className='text-2xl pt-5 uppercase'>JOIN OUR ADICLUB & GET 15% OFF</h1>
        <button className='cursor-pointer flex border bg-white text-gray-950 px-6 py-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.9)] transition-all hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.25)] hover:translate-x-0.5 hover:translate-y-0.5'>SHOP NOW <MoveRight /></button>
      </div>
      <div className='text-gray-100 flex justify-self-center  w-[60%] py-10 text-xl'>
        <div className='flex flex-col w-1/6 gap-2.5 pl-4'>
          <h3 className='uppercase font-bold'>Products</h3>
          <Link className='text-[16px]' href={"#"}>Shoes</Link>
          <Link className='text-[16px]' href={"#"}>Clothing</Link>
          <Link className='text-[16px]' href={"#"}>Accesories</Link>
          <Link className='text-[16px]' href={"#"}>Gift Cards</Link>
          <br />
          <Link className='text-[16px]' href={"#"}>New Arrivals</Link>
          <Link className='text-[16px]' href={"#"}>Best Seller</Link>
          <Link className='text-[16px]' href={"#"}>Release Dates</Link>
          <Link className='text-[16px]' href={"#"}>Sale</Link>
        </div>
        <div className='flex flex-col w-1/6 gap-2.5 pl-4'>
          <h3>Sports</h3>
          <Link className='text-[16px]' href={"#"}>Soccer</Link>
          <Link className='text-[16px]' href={"#"}>Running</Link>
          <Link className='text-[16px]' href={"#"}>Basketball</Link>
          <Link className='text-[16px]' href={"#"}>Football</Link>
          <Link className='text-[16px]' href={"#"}>Outdoor</Link>
          <Link className='text-[16px]' href={"#"}>Golf</Link>
          <Link className='text-[16px]' href={"#"}>Baseball</Link>
          <Link className='text-[16px]' href={"#"}>Tennis</Link>
          <Link className='text-[16px]' href={"#"}>Skateboarding</Link>
          <Link className='text-[16px]' href={"#"}>Workout</Link>
        </div>
        <div className='flex flex-col w-1/6 gap-2.5 pl-4'>
          <h3>Collections</h3>
          <Link className='text-[16px]' href={"#"}>adicolor</Link>
          <Link className='text-[16px]' href={"#"}>Ultraboost</Link>
          <Link className='text-[16px]' href={"#"}>Forum</Link>
          <Link className='text-[16px]' href={"#"}>Superstar</Link>
          <Link className='text-[16px]' href={"#"}>Running Shoes</Link>
          <Link className='text-[16px]' href={"#"}>adilette</Link>
          <Link className='text-[16px]' href={"#"}>Stan Smith</Link>
          <Link className='text-[16px]' href={"#"}>adizero</Link>
          <Link className='text-[16px]' href={"#"}>Tiro</Link>
          <Link className='text-[16px]' href={"#"}>Cloudfoam Pure</Link>
        </div>
        <div className='flex flex-col w-1/6 gap-2.5 pl-4'>
          <h3 className='uppercase'>support</h3>
          <Link className='text-[16px]' href={"#"}>Help</Link>
          <Link className='text-[16px]' href={"#"}>Return & Exchanges</Link>
          <Link className='text-[16px]' href={"#"}>Shipping</Link>
          <Link className='text-[16px]' href={"#"}>Order Tracker</Link>
          <Link className='text-[16px]' href={"#"}>Store Locator</Link>
          <Link className='text-[16px]' href={"#"}>Size Charts</Link>
          <Link className='text-[16px]' href={"#"}>Gift Card Balance</Link>
          <Link className='text-[16px]' href={"#"}>How to Clean Shoes</Link>
          <Link className='text-[16px]' href={"#"}>Bra Fit Guide</Link>
          <Link className='text-[16px]' href={"#"}>Breathing for Running</Link>
          <Link className='text-[16px]' href={"#"}>Promotions</Link>
          <Link className='text-[16px]' href={"#"}>Sitemap</Link>

        </div>
        <div className='flex flex-col w-1/6 gap-2.5 pl-4'>
          <h3>Company Info</h3>
          <Link className='text-[16px]' href={"#"}>About Us</Link>
          <Link className='text-[16px]' href={"#"}>Student Discount</Link>
          <Link className='text-[16px]' href={"#"}>Military & Healtcare Discount</Link>
          <Link className='text-[16px]' href={"#"}>adidas Stories</Link>
          <Link className='text-[16px]' href={"#"}>adidas App</Link>
          <Link className='text-[16px]' href={"#"}>Impact</Link>
          <Link className='text-[16px]' href={"#"}>People</Link>
          <Link className='text-[16px]' href={"#"}>Planet</Link>
          <Link className='text-[16px]' href={"#"}>adiClub</Link>
          <Link className='text-[16px]' href={"#"}>Afiliates</Link>
          <Link className='text-[16px]' href={"#"}>Press</Link>
          <Link className='text-[16px]' href={"#"}>Careers</Link>
          <Link className='text-[16px]' href={"#"}>California Transparency in Supply Chains Act</Link>
          <Link className='text-[16px]' href={"#"}>Responsible Disclousure</Link>
          <Link className='text-[16px]' href={"#"}>Transparency in Coverage</Link>
        </div>
        <div className='flex flex-col w-1/6 gap-2.5 pl-4'>
          <h3>FOLLOW US</h3>
          <FaFacebook/>
          <FaInstagram/>
          <FaTwitter/>
          <FaPinterest/>
          <FaTiktok/>
          <FaYoutube/>
        </div>
      </div>
      <hr className='border-gray-300'/>
      <div className='py-10'>
        <h2 className='text-xs font-bold text-center'>© 2026 adidas America, Inc.</h2>
        
      </div>
    </div>
  )
}
