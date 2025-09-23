'use client';

import React from 'react'
import Link from 'next/link'
import {
  Card,
  CardBody,
  Button,
  Image,
  Chip
} from '@heroui/react'
import { useParams } from 'next/navigation';

const products = [
  {
    title: 'Pulls',
    price: '$49.99',
    image: '/generate_product.png',
    hover_image: '/hover_generate_product.png',
    description: 'The T-Bar aluminium handle shown above features a sleek, modern cylindrical design, offering durability and a comfortable grip. Available in multiple sizes, it’s perfect for cabinets, drawers, and doors, enhancing both style and functionality.'
  },
  {
    title: 'Knobs',
    price: '$39.99',
    image: '/generate_product2.png',
    hover_image: '/hover_generate_product.png',
    description: 'The T-Bar aluminium handle shown above features a sleek, modern cylindrical design, offering durability and a comfortable grip. Available in multiple sizes, it’s perfect for cabinets, drawers, and doors, enhancing both style and functionality.'
  }
]

const Product = () => {
  const params = useParams();
  const locale = (params && (params as any).locale) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'en');
  return (
    <>
      <h3>Product</h3>
      <div className="p-6 flex flex-col justify-center items-center gap-5">
        {products.length > 0 && (
          products.map((product, index) => (
            <Card
              isBlurred
              className="border-none bg-white/80 dark:bg-default-100/50 max-w-[910px]"
              shadow="sm"
              key={index}
            >
              <CardBody>
                <div className="grid grid-cols-6 md:grid-cols-12 gap-6 md:gap-4 justify-center relative">
                  <Chip
                    classNames={{
                      base: "bg-gradient-to-br from-primary via-primary-50 to-primary border-small border-white/50 shadow-primary",
                      content: "drop-shadow-xs shadow-black text-black",
                    }}
                    className="absolute top-0 right-0"
                    variant="shadow"
                  >
                    {product.price}
                  </Chip>

                  <div className="relative col-span-6 md:col-span-5">
                    <div
                      className="w-full h-[350px] overflow-hidden rounded-lg"
                      onMouseEnter={(e) => {
                        const img = (e.currentTarget.querySelector('img') as HTMLImageElement | null)
                        if (img && product.hover_image) img.src = product.hover_image
                      }}
                      onMouseLeave={(e) => {
                        const img = (e.currentTarget.querySelector('img') as HTMLImageElement | null)
                        if (img) img.src = product.image
                      }}
                      onFocus={(e) => {
                        const img = (e.currentTarget.querySelector('img') as HTMLImageElement | null)
                        if (img && product.hover_image) img.src = product.hover_image
                      }}
                      onBlur={(e) => {
                        const img = (e.currentTarget.querySelector('img') as HTMLImageElement | null)
                        if (img) img.src = product.image
                      }}
                      tabIndex={0}
                      role="group"
                    >
                      <Image
                        alt={`${product.title} image`}
                        className="object-cover w-full h-full"
                        height={350}
                        shadow="md"
                        src={product.image}
                        width="100%"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col col-span-6 md:col-span-7 justify-between gap-6">
                    <div className="flex justify-between items-start">
                      <div className="flex flex-col gap-0">
                        <h2 className="mt-2">{product.title}</h2>
                        <p className="text-small text-text-secondary mt-3">{product.description}</p>
                      </div>
                    </div>

                    <div className="flex w-full items-center justify-between">
                      <Button
                        as={Link}
                        href={`/${locale}/reseller/product/${product.title.toLowerCase()}`}
                        color="primary"
                        variant="shadow"
                        className="w-full"
                      >
                        Buy Now
                      </Button>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>
          ))
        )}
      </div>
    </>
  )
}

export default Product