import { productType } from "@/libs/products";
import Link from "next/link";

export default function ProductCardComponent({
  id,
  title,
  description,
  slug,
  images,
}: productType) {
  return (
    <Link href={`/product/${slug}`}>
      <div className="m-5 cursor-pointer rounded-lg bg-amber-100 p-5 transition hover:scale-[1.02] hover:bg-amber-200">

        <img
          src={images[0]}
          alt={title}
          className="w-full h-[250px] object-cover rounded-lg"
        />

        <h2 className="text-lg mt-3 text-gray-500">
          #{id}
        </h2>

        <h2 className="text-2xl font-bold mt-2">
          {title}
        </h2>

        <p className="line-clamp-3 text-lg mt-2">
          {description}
        </p>

      </div>
    </Link>
  );
}