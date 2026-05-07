import { Navbar } from "@/components/Navbar";
import { AboutUs } from "@/components/otros/AboutUs";
import { CardProduct } from "@/components/otros/CardProduct";
import { Description } from "@/components/otros/Description";
import { Offer } from "@/components/otros/Offer";
import { PrimeCard } from "@/components/otros/PrimeCard";
import { RelatedResources } from "@/components/otros/RelatedResources";
import { SelectionOffer } from "@/components/otros/SelectionOffer";
import { ArrowRight, MoveRight } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-gray-50 z-0 font-[--font-notable]">

      <div className="bg-gray-950">
        <p className="text-white text-center p-2 uppercase text-sm font-bold cursor-pointer">
          FREE STANDARD SHIPPING WITH ADICLUB
        </p>
      </div>
      <Navbar />
      <div className="bg-zinc-300">
        <p className="text-zinc-950 text-center p-2 text-xs font-bold cursor-pointer">
          Save 25% on full price and sale items only in the app.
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
      <CardProduct/>
      <h3 className="text-gray-950 text-4xl mx-[8%] font-bold">SHOP FIFA WORLD CUP 26™</h3>
      <SelectionOffer/>
      <PrimeCard/>
      <RelatedResources/>
      <Offer/>
      <Description/>
      <AboutUs/>
    </div>

  );
}

