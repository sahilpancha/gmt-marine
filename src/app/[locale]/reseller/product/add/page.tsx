'use client';

import React from 'react'
import {
  Card,
  CardBody,
  Button,
  Image,
  Chip
} from '@heroui/react'
import { useParams } from 'next/navigation';
import { useState } from 'react';
import { MdDeleteForever } from 'react-icons/md';

const AddProduct = () => {
  const params = useParams();
  const locale = (params && (params as any).locale) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'en');
  // Available sizes and colors (adjust as needed)
  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
  const colors = [
    { name: 'Black', value: '#000000' },
    { name: 'White', value: '#FFFFFF' },
    { name: 'Silver', value: '#C0C0C0' },
    { name: 'Gold', value: '#D4AF37' },
    { name: 'Blue', value: '#1E40AF' },
  ];

  // State for current selection and created boxes
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [boxes, setBoxes] = useState<Array<{ id: string; size: string; colorName: string; colorValue: string; quantity: number }>>([]);

  const createBox = () => {
    if (!selectedSize || !selectedColor) return;
    const colorObj = colors.find(c => c.value === selectedColor || c.name === selectedColor) || { name: selectedColor, value: selectedColor };
    const newBox = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      size: selectedSize,
      colorName: colorObj.name,
      colorValue: colorObj.value,
      quantity: 1,
    };
    setBoxes(prev => [...prev, newBox]);
    // Reset selection if you want single-use selection
    setSelectedSize(null);
    setSelectedColor(null);
  };

  const increaseQuantity = (id: string) => {
    setBoxes(prev => prev.map(b => b.id === id ? { ...b, quantity: b.quantity + 1 } : b));
  };

  const decreaseQuantity = (id: string) => {
    setBoxes(prev => prev.map(b => b.id === id ? { ...b, quantity: Math.max(1, b.quantity - 1) } : b));
  };

  const removeBox = (id: string) => setBoxes(prev => prev.filter(b => b.id !== id));
  return (
    <>
      <h3>Product Details</h3>
      <Card
        isBlurred
        className="border-none bg-white/60 dark:bg-default-100/50 max-full mt-4"
        shadow="md"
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

            <div className="relative col-span-6 md:col-span-4">
              <Image
                alt="Product image"
                className="object-cover"
                height={350}
                shadow="md"
                src="/product.jpeg"
                width="100%"
              />
            </div>

            <div className="flex flex-col col-span-6 md:col-span-8 justify-between gap-6">
              <div className="flex justify-between items-start">
                <div className="flex flex-col gap-0">
                  <h2>T-bar handle</h2>
                  <p className="text-small text-text-secondary mt-3">The T-Bar aluminium handle is a sleek and contemporary hardware solution designed to bring both style and functionality to your furniture. Made from premium-grade aluminium, it is lightweight yet highly durable, ensuring long-lasting performance. The cylindrical design provides a simple, modern look that blends seamlessly with a wide variety of interior themes, from minimalist kitchens to professional office spaces.</p>
                  <p className="text-small text-text-secondary mt-3">One of its key highlights is the brushed finish, which not only enhances the handle’s visual appeal but also resists smudges, scratches, and daily wear. This makes it a practical choice for high-traffic areas where durability and easy maintenance are essential. The smooth edges and round profile offer a comfortable grip, making it convenient for frequent use on cabinets, wardrobes, and drawers.</p>
                  <p className="text-small text-text-secondary mt-3">The T-Bar handle is available in multiple lengths, giving you the flexibility to choose the perfect size for your furniture. Whether you need a long handle for tall cabinet doors or a compact option for smaller drawers, this range provides a consistent design language across different applications. By combining functionality with a timeless design, the T-Bar aluminium handle is an ideal choice for enhancing the look and usability of both residential and commercial spaces.</p>
                </div>
              </div>

            </div>
          </div>
          <div className="grid grid-cols-6 md:grid-cols-12 gap-6 md:gap-4 justify-center mt-6">
            <div className="col-span-6">
              <div className='flex flex-col gap-6'>
                <div>
                  <h4 className="mb-2">Select Size</h4>
                  <div className="flex flex-wrap gap-2">
                    {sizes.map(sz => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`px-3 py-1 rounded-md border ${selectedSize === sz ? 'border-primary bg-primary/20' : 'border-gray-300 bg-white/50'}`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="mb-2">Select Color</h4>
                  <div className="flex flex-wrap gap-2 items-center">
                    {colors.map(col => (
                      <button
                        key={col.name}
                        onClick={() => setSelectedColor(col.value)}
                        title={col.name}
                        className={`w-10 h-10 rounded-md border ${selectedColor === col.value ? 'ring-2 ring-offset-1 ring-primary' : 'border-gray-300'}`}
                        style={{ backgroundColor: col.value }}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 items-center">
                  <Button color="primary" variant="shadow" onClick={createBox} disabled={!selectedSize || !selectedColor}>
                    Create Box
                  </Button>
                  <div className="text-small text-text-secondary">
                    {selectedSize ? `Selected size: ${selectedSize}` : 'No size'} • {selectedColor ? `Selected color` : 'No color'}
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-6">
              {boxes.length > 0 && (
                <div>
                  <h4 className="mb-2">Created Boxes</h4>
                  <div className="grid grid-cols-1 gap-3">
                    {boxes.map(b => (
                      <div key={b.id} className="flex items-center gap-3 p-3 border rounded-md bg-white/60 relative">
                        <div className="absolute top-1 right-1">
                            <MdDeleteForever className='text-2xl text-danger' onClick={() => removeBox(b.id)} />
                        </div>
                        <div className="w-12 h-12 rounded-sm border" style={{ backgroundColor: b.colorValue }} />
                        <div className="flex-1">
                          <div className="font-medium">Size: {b.size}</div>
                          <div className="text-small text-text-secondary">Color: {b.colorName}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            aria-label={`decrease-quantity-${b.id}`}
                            onClick={() => decreaseQuantity(b.id)}
                            className="px-2 py-1 rounded border bg-white/70"
                          >
                            -
                          </button>
                          <div className="px-3 py-1 text-center min-w-[36px]">{b.quantity}</div>
                          <button
                            aria-label={`increase-quantity-${b.id}`}
                            onClick={() => increaseQuantity(b.id)}
                            className="px-2 py-1 rounded border bg-white/70"
                          >
                            +
                          </button>
                          {/* <Button isIconOnly aria-label="Take a photo" color="warning" variant="faded">
                            <FaPlus />
                          </Button> */}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardBody>
      </Card>
    </>
  )
}

export default AddProduct