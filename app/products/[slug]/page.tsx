import { notFound } from "next/navigation";

type Params = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function DetailProduct({
  params,
}: Params) {

  const { slug } = await params;

  const BASE_URL =
    process.env.NEXT_PUBLIC_API_URL;

  const response = await fetch(
    `${BASE_URL}/api/v1/products/${slug}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    notFound();
  }

  const product = await response.json();

  return (
    <div className="max-w-xl mx-auto mt-10 rounded-lg bg-amber-100 p-5">

      <img
        src={product.images[0]}
        alt={product.title}
        className="w-full h-[350px] object-cover rounded-lg"
      />

      <h1 className="text-3xl font-bold mt-5">
        {product.title}
      </h1>

      <p className="text-lg mt-3">
        {product.description}
      </p>

      <h2 className="text-2xl text-green-600 font-semibold mt-4">
        ${product.price}
      </h2>

    </div>
  );
}