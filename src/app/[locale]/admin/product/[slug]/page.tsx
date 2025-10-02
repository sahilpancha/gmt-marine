'use client';

import { IFinishModel } from '@/models/finish';
import { IProductModel } from '@/models/product';
import { ISizeModel } from '@/models/size';
import finishService from '@/services/finish-service';
import productService from '@/services/product-service';
import sizeService from '@/services/size-service';
import orderService from '@/services/order-service';
import toast from 'react-hot-toast';
import { HttpStatusCode } from '@/utils/enums';
import {
  Button,
  Card,
  CardBody,
  Image,
} from '@heroui/react';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FaMinus, FaPlus } from 'react-icons/fa6';
import { IoMdClose } from 'react-icons/io';
import { convertlbhValue } from '@/utils/common-function';
import { useRouter } from 'next13-progressbar';

const AddProduct = () => {
  const router = useRouter();
  const params = useParams();
  const slug = (params && (params as any).slug) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[3] : '1');
  const locale = (params && (params as any).locale) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'en');

  const [product, setProduct] = useState<IProductModel | null>(null);
  const [sizes, setSizes] = useState<ISizeModel[] | []>([]);
  const [finishes, setFinishes] = useState<IFinishModel[] | []>([]);

  useEffect(() => {
    if (slug) {
      fetchProductById(+slug)
      fetchSizes(+slug)
      fetchFinishes()
    }
  }, []);

  const fetchProductById = async (id: number) => {
    await productService
      .getProductById(id)
      .then((response) => {
        if (response?.data?.statusCode === HttpStatusCode.Success) {
          setProduct(response?.data?.data);
        } else {
          setProduct(null);
        }
      });
  };

  const fetchSizes = async (id: number) => {
    const payload = {
      product_id: id
    }
    await sizeService
      .getAllSizes(payload)
      .then((response) => {
        if (response?.data?.statusCode === HttpStatusCode.Success) {
          
          setSizes(response?.data?.data);
        } else {
          setSizes([]);
        }
      });
  };

  const fetchFinishes = async () => {
    await finishService
      .getAllFinishes()
      .then((response) => {
        if (response?.data?.statusCode === HttpStatusCode.Success) {
          setFinishes(response?.data?.data);
        } else {
          setFinishes([]);
        }
      });
  };

  const [selectedSize, setSelectedSize] = useState<ISizeModel | null>(null);
  const [selectedColor, setSelectedColor] = useState<IFinishModel | null>(null);

  const pricePerBox = product?.price || 49.99;

  const [preQuantity, setPreQuantity] = useState<number>(1);

  const [boxes, setBoxes] = useState<Array<{ id: string; size_id: number; size_label: string; color_id: number; color_name: string; color_code: string; quantity: number }>>([]);

  const createBox = () => {
    if (!selectedSize || !selectedColor) return;

    const newBox = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      size_id: Number(selectedSize.id),
      size_label: convertlbhValue(selectedSize.length, selectedSize.width, selectedSize.height),
      color_id: Number(selectedColor.id),
      color_name: selectedColor.name || '',
      color_code: selectedColor.code || '#ffffff',
      quantity: preQuantity || 1,
    };
    setBoxes(prev => [...prev, newBox]);
    setSelectedSize(null);
    setSelectedColor(null);
    setPreQuantity(1);
  };

  const increaseQuantity = (id: string) => {
    setBoxes(prev => prev.map(b => b.id === id ? { ...b, quantity: b.quantity + 1 } : b));
  };

  const decreaseQuantity = (id: string) => {
    setBoxes(prev => prev.map(b => b.id === id ? { ...b, quantity: Math.max(1, b.quantity - 1) } : b));
  };

  const removeBox = (id: string) => setBoxes(prev => prev.filter(b => b.id !== id));

  // Calculate totals and discounts
  const subtotal = boxes.reduce((sum, b) => sum + b.quantity * pricePerBox, 0);
  const totalBoxesCount = boxes.reduce((sum, b) => sum + b.quantity, 0);
  const discountPercent = totalBoxesCount >= 4 ? 0.10 : (totalBoxesCount >= 2 ? 0.05 : 0);
  const discountAmount = subtotal * discountPercent;
  const finalTotal = subtotal - discountAmount;
  const [isSubmitting, setIsSubmitting] = useState(false);

  const buildOrderPayload = () => {
    const order_items = boxes.map(b => ({
      product_id: product?.id,
      size_id: b.size_id,
      finish_id: b.color_id,
      quantity: b.quantity,
      unit_price: pricePerBox,
      total_price: +(b.quantity * pricePerBox).toFixed(2),
    }));

    return {
      order_items,
      subtotal: +subtotal.toFixed(2),
      discount: +discountAmount.toFixed(2),
      total: +finalTotal.toFixed(2),
    };
  };

  const handleBuyNow = async () => {
    if (boxes.length === 0) return;

    setIsSubmitting(true);
    const payload = buildOrderPayload();

    // await orderService
    //   .createOrder(payload)
    //   .then((response) => {
    //     if (response?.data?.statusCode === HttpStatusCode.Success) {
    //       toast.success(response?.data?.message);
          router.push(`/${locale}/reseller/orders/order-confirmed`);
      //   }
      // });

    setIsSubmitting(false);
  };
  return (
    <div className='grid grid-cols-6 md:grid-cols-12 gap-6 md:gap-4 justify-center p-4'>
      <div className="col-span-6 md:col-span-6">
        <div className="relative w-[80%]">
          <Image
            alt="Product image"
            className="object-cover"
            height={450}
            shadow="md"
            src='/hover_generate_product.png'
            width="100%"
          />
          <div className="absolute z-10 top-1/2 -right-1/2 -translate-x-1/2 -translate-y-1/2 w-[50%] h-[50%]">
            <Image
              alt="Product image"
              className="object-cover"
              height={275}
              shadow="md"
              src='/generate_product.png'
              width="100%"
            />
          </div>
        </div>
      </div>
      <div className='col-span-6 md:col-span-6'>
        <Card
          isBlurred
          className="border-none bg-white/80 dark:bg-default-100/50 max-full"
          shadow="md"
        >
          <CardBody className="relative">
            <h2>{product?.name ?? 'Pulls'}</h2>
            <p className="text-small text-text-secondary border-b-1 border-b-[#e5eee9] py-3">{product?.description ?? 'The T-Bar aluminium handle shown above features a sleek, modern cylindrical design, offering durability and a comfortable grip. Available in multiple sizes, it’s perfect for cabinets, drawers, and doors, enhancing both style and functionality.'}</p>
            <div className="py-4">
              <h4 className="mb-2">Select Size</h4>
              <div className="flex flex-wrap gap-2">
                {sizes.map(sz => (
                  <button
                    key={sz?.id}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-3 py-1 rounded-md border ${selectedSize?.id === sz?.id ? 'border-primary bg-primary/20' : 'border-gray-300 bg-white/50'}`}
                  >
                    {convertlbhValue(sz?.length, sz?.width, sz?.height)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-2">Select Finishes</h4>
              <div className="flex flex-wrap gap-2 items-center">
                {finishes.map(col => (
                  <button
                    key={col.name}
                    onClick={() => setSelectedColor(col)}
                    title={col.name}
                    className={`w-10 h-10 rounded-md border ${selectedColor?.id === col?.id ? 'ring-2 ring-offset-1 ring-primary' : 'border-gray-300'}`}
                    style={{ backgroundColor: col?.code }}
                  />
                ))}
              </div>
            </div>

            <div className="flex justify-between items-center py-4">
              <h4>{product?.price ?? '$49.99'}</h4>
              <div className='flex items-center gap-2'>
                <FaMinus className="text-xl cursor-pointer" onClick={() => setPreQuantity(q => Math.max(1, q - 1))} />
                <div className="px-4 py-2 min-w-[48px] text-center">{preQuantity}</div>
                <FaPlus className="text-xl cursor-pointer" onClick={() => setPreQuantity(q => q + 1)} />
              </div>
            </div>

            <div className="flex gap-2 items-center">
              <div className="flex items-center gap-3">
                <Button color="primary" variant="shadow" onClick={createBox} isDisabled={!selectedSize || !selectedColor}>
                  Create Box
                </Button>
              </div>
              <div>
                <div className="text-small text-text-secondary">
                  {selectedSize ? `Selected size: ${convertlbhValue(selectedSize.length, selectedSize.width, selectedSize.height)}` : 'No size'}
                </div>
                <div className="text-small text-text-secondary">
                  {selectedColor ? `Selected color: ${selectedColor?.name}` : 'No color'}
                </div>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* {boxes.length > 0 && (
          <Card
            isBlurred
            className="border-none bg-white/80 dark:bg-default-100/50 max-full mt-4"
            shadow="md"
          >
            <CardBody>
              <div className='pb-4'>
                <h4 className="mb-2">Created Boxes</h4>
                <div className="grid grid-cols-1 gap-3">
                  {boxes.map(b => (
                    <div key={b.id} className="flex items-center gap-3 p-3 border-b-1 border-[#e5eee9] last:border-b-0 bg-white/60 relative">
                      <div className="w-12 h-12 rounded-sm border border-[#e5eee9]" style={{ backgroundColor: b.colorValue }} />
                      <div className="flex-1">
                        <div className="font-medium">Size: {b.sizeLabel}</div>
                        <div className="flex items-center gap-2">
                          <FaMinus className="text-xl cursor-pointer" onClick={() => decreaseQuantity(b.id)} />
                          <div className="px-3 py-1 text-center min-w-[36px]">{b.quantity}</div>
                          <FaPlus className="text-xl cursor-pointer" onClick={() => increaseQuantity(b.id)} />
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-y-4">
                        <IoMdClose className='text-xl text-danger cursor-pointer' onClick={() => removeBox(b.id)} />
                        <div className="ml-4 text-right flex items-center gap-2">
                          <div className="font-medium">Total</div>
                          <div className="text-small text-text-secondary">${(b.quantity * pricePerBox).toFixed(2)}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-4">
                <h4 className="mb-2">Price Details</h4>
                <div className="space-y-2 mb-3">
                  <div className="flex justify-between items-center">
                    <div className="text-small text-text-secondary">Subtotal</div>
                    <div className="font-medium">${subtotal.toFixed(2)}</div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="text-small text-text-secondary">Discount {discountPercent > 0 ? `(${(discountPercent * 100).toFixed(0)}%)` : ''}</div>
                    <div className="font-medium text-danger">-${discountAmount.toFixed(2)}</div>
                  </div>
                  <div className="flex justify-between items-center border-t-1 border-t-[#e5eee9] pt-2">
                    <div className="font-medium">Final Total</div>
                    <div className="font-medium">${finalTotal.toFixed(2)}</div>
                  </div>
                </div>
                <Button color="primary" variant="shadow" className="w-full" onClick={() => alert(`Proceed to purchase - Total: $${finalTotal.toFixed(2)}`)} disabled={boxes.length === 0}>
                  Buy Now
                </Button>
              </div>
            </CardBody>
          </Card>
        )} */}
      </div>
      <div className='col-span-12'>
        {boxes.length > 0 && (
          <div className='grid grid-cols-6 md:grid-cols-12 gap-6 md:gap-4 justify-center'>
            <div className="col-span-6 md:col-span-8">
              <Card
                isBlurred
                className="border-none bg-white/80 dark:bg-default-100/50 w-full mt-4"
                shadow="md"
              >
                <CardBody>
                  <div className='pb-4'>
                    <h4 className="mb-2">Created Boxes</h4>
                    <div className="grid grid-cols-1 gap-3">
                      {boxes.map(b => (
                        <div key={b.id} className="flex items-center gap-3 p-3 border-b-1 border-[#e5eee9] last:border-b-0 bg-white/60 relative">
                          <div className="w-12 h-12 rounded-sm border border-[#e5eee9]" style={{ backgroundColor: b.color_code }} />
                          <div className="flex-1">
                            <div className="font-medium">Size: {b.size_label}</div>
                            <div className="flex items-center gap-2">
                              <FaMinus className="text-xl cursor-pointer" onClick={() => decreaseQuantity(b.id)} />
                              <div className="px-3 py-1 text-center min-w-[36px]">{b.quantity}</div>
                              <FaPlus className="text-xl cursor-pointer" onClick={() => increaseQuantity(b.id)} />
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-y-4">
                            <IoMdClose className='text-xl text-danger cursor-pointer' onClick={() => removeBox(b.id)} />
                            <div className="ml-4 text-right flex items-center gap-2">
                              <div className="font-medium">Total</div>
                              <div className="text-small text-text-secondary">${(b.quantity * pricePerBox).toFixed(2)}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardBody>
              </Card>
            </div>
            <div className="col-span-6 md:col-span-4">
              <Card
                isBlurred
                className="border-none bg-white/80 dark:bg-default-100/50 w-full mt-4"
                shadow="md"
              >
                <CardBody>
                  <div>
                    <h4 className="mb-2">Price Details</h4>
                    <div className="space-y-2 mb-3">
                      <div className="flex justify-between items-center">
                        <div className="text-small text-text-secondary">Subtotal</div>
                        <div className="font-medium">${subtotal.toFixed(2)}</div>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="text-small text-text-secondary">Discount {discountPercent > 0 ? `(${(discountPercent * 100).toFixed(0)}%)` : ''}</div>
                        <div className="font-medium text-danger">-${discountAmount.toFixed(2)}</div>
                      </div>
                      <div className="flex justify-between items-center border-t-1 border-t-[#e5eee9] pt-2">
                        <div className="font-medium">Final Total</div>
                        <div className="font-medium">${finalTotal.toFixed(2)}</div>
                      </div>
                    </div>
                    <Button color="primary" variant="shadow" className="w-full" onClick={handleBuyNow} isDisabled={boxes.length === 0 || isSubmitting}>
                      {isSubmitting ? 'Processing...' : 'Buy Now'}
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AddProduct