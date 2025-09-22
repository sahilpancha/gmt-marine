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

const Product = () => {
  const params = useParams();
  const locale = (params && (params as any).locale) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'en');
  return (
    <>
      <h3>Product</h3>
      <div className="p-6 flex justify-center">
        <Card
          isBlurred
          className="border-none bg-background/60 dark:bg-default-100/50 max-w-[810px]"
          shadow="sm"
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
                $49.99
              </Chip>

              <div className="relative col-span-6 md:col-span-6">
                <Image
                  alt="Product image"
                  className="object-cover"
                  height={350}
                  shadow="md"
                  src="/product.jpeg"
                  width="100%"
                />
              </div>

              <div className="flex flex-col col-span-6 md:col-span-6 justify-between gap-6">
                <div className="flex justify-between items-start">
                  <div className="flex flex-col gap-0">
                    <h2 className="mt-2">T-bar handle</h2>
                    <p className="text-small text-text-secondary mt-3">The T-Bar aluminium handle shown above features a sleek, modern cylindrical design, offering durability and a comfortable grip. Available in multiple sizes, it’s perfect for cabinets, drawers, and doors, enhancing both style and functionality.</p>
                  </div>
                </div>

                <div className="flex w-full items-center justify-between">
                  <Button
                    as={Link}
                    href={`/${locale}/reseller/product/add`}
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
      </div>
    </>
  )
}

export default Product