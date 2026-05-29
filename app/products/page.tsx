"use client";

import { useEffect, useState } from "react";
import { productType } from "@/libs/products";
import ProductCardComponent from "@/components/productcard";

type productData = productType[];

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export default function ProductPage() {
  const [products, setProduct] = useState<productData>([]);

  useEffect(() => {
    async function getData() {
      try {
        const response = await fetch(
          `${BASE_URL}/api/v1/products`
        );

        const data = await response.json();

        // EscuelaJS returns array directly
        setProduct(data);

      } catch (error) {
        console.log(error);
      }
    }

    getData();
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5">
      {products.map((product) => (
        <ProductCardComponent
          key={product.id}
          id={product.id}
          title={product.title}
          description={product.description}
          slug={product.slug}
          images={product.images}
          price={product.price}
        />
      ))}
    </div>
  );
}