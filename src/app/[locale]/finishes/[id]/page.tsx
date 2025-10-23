import productService from "@/services/product-service";
import Image from "next/image";

export default async function ProductDetailsPage({
  params,
}: {
  params: { locale: string; id: string };
}) {
  const productId = parseInt(params.id, 10);
  const product = productService.getProductDetails(productId);

  if (!product) {
    return (
      <div className="p-10 text-center text-gray-500">
        Product not found.
      </div>
    );
  }

  return (
    <div className="bg-[#f9f7f2] text-black min-h-screen">
      <div className="flex flex-col lg:flex-row items-start  justify-center gap-10 px-10 py-16 max-w-[1600px] mx-auto">
        {/* LEFT SECTION */}
        <div className="relative flex-1 w-full flex justify-end right-[100px]">
          {/* Background / Lifestyle Image */}
          <div className="relative w-200 h-[600px]">
            <Image
              src={product.primaryImage}
              alt={product.name}
              fill
              className="object-cover"
            />
          </div>

          {/* Floating secondary product image */}
          <div className="absolute top-1/2 -translate-y-1/2 right-[-150px] bg-white p-4 shadow-md">
            <Image
              src={product.secondaryImage}
              alt={`${product.name} secondary`}
              width={350}
              height={500}
              className="object-contain"
            />
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex-1 max-w-md pl-10 mt-10 lg:mt-0">
          <h1 className="text-[2.5rem] font-semibold mb-4 tracking-wide">
            {product.name}
          </h1>

          <p className="text-gray-800 leading-relaxed mb-6 text-[1.05rem]">
            {product.description}
          </p>

          <hr className="border-gray-300 mb-6" />

          <h2 className="text-2xl font-semibold mb-2 uppercase tracking-wide">
            {product.color}
          </h2>

          <div className="flex items-center gap-3 mb-4">
            <div className={`w-8 h-8 rounded-full bg-[${product.hexCode}] border border-gray-400`}></div>
            {/* <p className="text-gray-700">En mattsvart färg med en skulptural karaktär.</p> */}
          </div>

          <p className="text-xl mb-6 font-medium">{product.price}</p>

          {/* <button className="bg-black text-white px-6 py-3 text-sm uppercase tracking-wider hover:bg-gray-800 transition-all">
            Learn More
          </button> */}

        </div>
      </div>
    </div>
  );
}
