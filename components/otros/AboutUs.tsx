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
      <div className='text-gray-100 flex self-center  w-[60%] pt-10'>
        <div className='flex flex-col w-1/6 gap-2.5'>
          <h3 className='uppercase font-bold'>Products</h3>
          <Link href={"#"}>Shoes</Link>
          <Link href={"#"}>Clothing</Link>
          <Link href={"#"}>Accesories</Link>
          <Link href={"#"}>Gift Cards</Link>
          <br />
          <Link href={"#"}>New Arrivals</Link>
          <Link href={"#"}>Best Seller</Link>
          <Link href={"#"}>Release Dates</Link>
          <Link href={"#"}>Sale</Link>
        </div>
        <div className='flex flex-col w-1/6 gap-2.5'>
          <h3>Sports</h3>
          <Link href={"#"}>Soccer</Link>
          <Link href={"#"}>Running</Link>
          <Link href={"#"}>Basketball</Link>
          <Link href={"#"}>Football</Link>
          <Link href={"#"}>Outdoor</Link>
          <Link href={"#"}>Golf</Link>
          <Link href={"#"}>Baseball</Link>
          <Link href={"#"}>Tennis</Link>
          <Link href={"#"}>Skateboarding</Link>
          <Link href={"#"}>Workout</Link>
        </div>
        <div className='flex flex-col w-1/6 gap-2.5'>
          <h3>Collections</h3>
          <Link href={"#"}>adicolor</Link>
          <Link href={"#"}>Ultraboost</Link>
          <Link href={"#"}>Forum</Link>
          <Link href={"#"}>Superstar</Link>
          <Link href={"#"}>Running Shoes</Link>
          <Link href={"#"}>adilette</Link>
          <Link href={"#"}>Stan Smith</Link>
          <Link href={"#"}>adizero</Link>
          <Link href={"#"}>Tiro</Link>
          <Link href={"#"}>Cloudfoam Pure</Link>
        </div>
        <div className='flex flex-col w-1/6 gap-2.5'>
          <h3 className='uppercase'>support</h3>
          <Link href={"#"}>Help</Link>
          <Link href={"#"}>Return & Exchanges</Link>
          <Link href={"#"}>Shipping</Link>
          <Link href={"#"}>Order Tracker</Link>
          <Link href={"#"}>Store Locator</Link>
          <Link href={"#"}>Size Charts</Link>
          <Link href={"#"}>Gift Card Balance</Link>
          <Link href={"#"}>How to Clean Shoes</Link>
          <Link href={"#"}>Bra Fit Guide</Link>
          <Link href={"#"}>Breathing for Running</Link>
          <Link href={"#"}>Promotions</Link>
          <Link href={"#"}>Sitemap</Link>

        </div>
        <div className='flex flex-col w-1/6 gap-2.5'>
          <h3>Company Info</h3>
          <Link href={"#"}>About Us</Link>
          <Link href={"#"}>Student Discount</Link>
          <Link href={"#"}>Military & Healtcare Discount</Link>
          <Link href={"#"}>adidas Stories</Link>
          <Link href={"#"}>adidas App</Link>
          <Link href={"#"}>Impact</Link>
          <Link href={"#"}>People</Link>
          <Link href={"#"}>Planet</Link>
          <Link href={"#"}>adiClub</Link>
          <Link href={"#"}>Afiliates</Link>
          <Link href={"#"}>Press</Link>
          <Link href={"#"}>Careers</Link>
          <Link href={"#"}>California Transparency in Supply Chains Act</Link>
          <Link href={"#"}>Responsible Disclousure</Link>
          <Link href={"#"}>Transparency in Coverage</Link>
        </div>
        <div className='flex flex-col w-1/6 gap-2.5'>
          <h3>FOLLOW US</h3>
          <FaFacebook/>
          <FaInstagram/>
          <FaTwitter/>
          <FaPinterest/>
          <FaTiktok/>
          <FaYoutube/>
        </div>
      </div>
    </div>
  )
}
