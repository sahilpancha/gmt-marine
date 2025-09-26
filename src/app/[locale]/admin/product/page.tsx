'use client';

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  Card,
  CardBody,
  Button,
  Image,
  Chip
} from '@heroui/react'
import { useParams } from 'next/navigation';
import productService from '@/services/product-service';
import { HttpStatusCode } from '@/utils/enums';
import { IProductModel } from '@/models/product';

const Product = () => {
  const params = useParams();
  const locale = (params && (params as any).locale) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'en');

  const [products, setProducts] = useState<Array<IProductModel>>([])

  useEffect(() => {
    fetchAllProducts()
  }, []);

  const fetchAllProducts = async () => {
    await productService
      .getAllProducts()
      .then((response) => {
        if (response?.data?.statusCode === HttpStatusCode.Success) {
          setProducts(response?.data?.data);
        } else {
          setProducts([]);
        }
      });
  };

  const handleAddClick = () => {
  }

  return (
    <>
      <div className='flex justify-between items-center w-full mb-5'>
        <p className='text-2xl'>Products</p>
        <div className='flex justify-between items-center gap-4'>
          <Button variant="solid" color='primary' className='text-black' onClick={handleAddClick}>
            Add
          </Button>
        </div>
      </div>
      <div className="p-6 flex flex-col justify-center items-center gap-5">
        {products.length > 0 && (
          products.map((product) => (
            <Card
              isBlurred
              className="border-none bg-white/80 dark:bg-default-100/50 max-w-[910px]"
              shadow="sm"
              key={product?.id}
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
                        if (img) img.src = '/hover_generate_product.png'
                      }}
                      onMouseLeave={(e) => {
                        const img = (e.currentTarget.querySelector('img') as HTMLImageElement | null)
                        if (img) img.src = '/generate_product.png'
                      }}
                      onFocus={(e) => {
                        const img = (e.currentTarget.querySelector('img') as HTMLImageElement | null)
                        if (img) img.src = '/hover_generate_product.png'
                      }}
                      onBlur={(e) => {
                        const img = (e.currentTarget.querySelector('img') as HTMLImageElement | null)
                        if (img) img.src = '/generate_product.png'
                      }}
                      tabIndex={0}
                      role="group"
                    >
                      <Image
                        alt={product.name}
                        className="object-cover w-full h-full"
                        height={350}
                        shadow="md"
                        src="/generate_product.png"
                        width="100%"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col col-span-6 md:col-span-7 justify-between gap-6">
                    <div className="flex justify-between items-start">
                      <div className="flex flex-col gap-0">
                        <h2 className="mt-2">{product.name}</h2>
                        <p className="text-small text-text-secondary mt-3">{product.description}</p>
                      </div>
                    </div>

                    <div className="flex w-full items-center justify-between">
                      <Button
                        as={Link}
                        href={`/${locale}/reseller/product/${product.id}`}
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