import { ProductCard } from "@/components/products/ProductCard";
import { product } from '../../../data/products';



export default function ProductPage() {

  return (

    <>
      {
        product.map(p => (
          <ProductCard product={p}/>
        
        ))
      }
        
    </>

  );
}