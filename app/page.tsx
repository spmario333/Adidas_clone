import {  CardProductHome } from "@/components/products/CardProductHome";
import { Description } from "@/components/home/Description";
import { Offer } from "@/components/home/Offer";
import { PrimeCard } from "@/components/home/PrimeCard";
import { RelatedResources } from "@/components/home/RelatedResources";
import { SelectionOffer } from "@/components/home/SelectionOffer";
import { FirstComponent } from "@/components/home/FirstComponent";

export default function Home() {
  return (
    <div className="bg-gray-50 z-0 ">

      <FirstComponent/>
      <CardProductHome />
      <SelectionOffer />
      <PrimeCard />
      <RelatedResources />
      <Offer />
      <Description />
      {/* <Footer /> */}
    </div>

  );
}

