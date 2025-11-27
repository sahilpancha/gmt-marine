'use client';

import CounterInput from '@/FormikFields/CounterInput';
import { IFinishModel } from '@/models/finish';
import { IProductModel } from '@/models/product';
import { ISizeModel } from '@/models/size';
import finishService from '@/services/finish-service';
import orderService from '@/services/order-service';
import productService from '@/services/product-service';
import sizeService from '@/services/size-service';
import { convertCurrency, convertInchValue, convertlbhValue } from '@/utils/common-function';
import { HttpStatusCode } from '@/utils/enums';
import {
  Button,
  Card,
  CardBody,
  Image,
  Select,
  SelectItem,
  Tab,
  Tabs
} from '@heroui/react';
import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import { useRouter } from 'next13-progressbar';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { IoMdClose } from 'react-icons/io';
import { useSelector } from 'react-redux';

import { TbResize } from "react-icons/tb";      // Size
import { MdColorLens } from "react-icons/md";   // Finish
import { HiTemplate } from 'react-icons/hi';

const qtyType = [
  {
    title: 'Cartoons',
    value: 'cartoons'
  },
  {
    title: 'Pieces',
    value: 'pieces'
  }
]

const AddProduct = () => {
  const router = useRouter();
  const params = useParams();
  const t = useTranslations();
  const slug = (params && (params as any).slug) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[3] : '1');
  const locale = (params && (params as any).locale) || (typeof window !== 'undefined' ? window.location.pathname.split('/')[1] : 'en');
  const userData = useSelector((state: any) => state?.UserData);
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
  const [selectedColor, setSelectedColor] = useState<string>('');


  const piecesPerBox = (product as any)?.pieces_per_box ?? (product as any)?.piecesPerBox ?? 100;
  console.log("🚀 ~ AddProduct ~ piecesPerBox:", piecesPerBox)
  const unitPrice = product?.price ?? 0.2;
  const pricePerBox = +(unitPrice * piecesPerBox).toFixed(2);


  const [preQuantity, setPreQuantity] = useState<number>(1);
  const [inCurrencyTotal, setInCurrencyTotal] = useState<number | null>(null);
  const [boxes, setBoxes] = useState<Array<{ id: string; size_id: number; size_label: string; color_id: number; color_name: string; quantity: number, total_pieces: number, price_per_piece: number }>>([]);

  const createCarton = () => {
    if (!selectedSize || !selectedColor) return;

    const isSame = boxes.some((b: any) => b.size_id === selectedSize?.id && b.color_id === Number(selectedColor));

    if (isSame) {
      toast.error(t('carton_already_added'));
      return;
    }

    const objColor = finishes?.find(f => f.id == selectedColor);

    if (!objColor) return;

    if (preQuantity <= 0) return;

    const newBox = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      size_id: Number(selectedSize.id),
      size_label: convertlbhValue(selectedSize.length, selectedSize.width, selectedSize.height),
      color_id: Number(objColor.id),
      color_name: objColor.name || '',
      quantity: preQuantity || 1,
      total_pieces: (selectedType && selectedType === 'pieces') ? preQuantity : preQuantity * piecesPerBox,
      price_per_piece: Number(effectiveUnitPrice.toFixed(2))
    };
    const initialQty = (selectedType && selectedType === 'pieces') ? 100 : 1;
    setBoxes(prev => [...prev, newBox]);
    setSelectedSize(null);
    setSelectedColor('0');
    setPreQuantity(initialQty);
  };

  const removeBox = (id: string) => setBoxes(prev => prev.filter(b => b.id !== id));

  const subtotal = boxes.reduce((sum, b) => sum + b.total_pieces * unitPrice, 0);
  const totalBoxesCount = boxes.reduce((sum, b) => sum + b.quantity, 0);
  const discountPercent = totalBoxesCount >= 4 ? 0.10 : (totalBoxesCount >= 2 ? 0.05 : 0);
  const discountAmount = subtotal * discountPercent;
  const finalTotal = subtotal - discountAmount;
  const effectiveUnitPrice = +(unitPrice * (1 - discountPercent)).toFixed(2);
  const effectivePricePerBox = +(pricePerBox * (1 - discountPercent)).toFixed(2);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedType, setSelectedType] = useState<string>('cartoons');



  const buildOrderPayload = () => {
    const order_items = boxes.map(b => ({
      product_id: Number(product?.id),
      size_id: b.size_id,
      finish_id: b.color_id,
      quantity: b.quantity,
      unit_price: effectivePricePerBox,
      total_price: +(b.quantity * effectivePricePerBox).toFixed(2),
      pieces_per_box: piecesPerBox,
      price_per_piece: effectiveUnitPrice,
    }));

    return {
      order_items,
      sub_total: +subtotal.toFixed(2),
      discount: +discountAmount.toFixed(2),
      total: +finalTotal.toFixed(2),
    };
  };

  const handleBuyNow = async () => {
    if (boxes.length === 0) return;

    setIsSubmitting(true);
    const payload = buildOrderPayload();

    await orderService
      .createOrder(payload)
      .then((response) => {
        if (response?.data?.statusCode === HttpStatusCode.Success) {
          toast.success(response?.data?.message);
          router.push(`/${locale}/agent/orders/order-confirmed`);
        }
      });

    setIsSubmitting(false);
  };

  useEffect(() => {
    const fetchConversion = async () => {
      const userCurrency = userData.currency;
      const converted = await convertCurrency(finalTotal, 'USD', userCurrency);
      if (!converted?.convertedAmount) return;
      setInCurrencyTotal(Number(converted?.convertedAmount));
    };

    if (finalTotal > 0) fetchConversion();
  }, [finalTotal]);

  return (
    <div className='grid grid-cols-6 md:grid-cols-12 gap-6 md:gap-4 justify-center p-4'>
      <div className="col-span-6 md:col-span-6">
        {/* <div className="relative">
          <Image
            alt="Product image"
            className="object-contain rounded-[20px]"
            height="100%"
            src={product?.secondary_image ? (process.env.NEXT_IMAGE_URL + product?.secondary_image) : ''}
            width="100%"
          />
          <div className="absolute z-10 -bottom-[70px] left-[100px] w-[50%] h-[40%]">
            <div className='h-[300px] w-[400px]'>
              <Image
                alt="Product image"
                className="object-contain"
                height="100%"
                src={(selectedSize && selectedSize.image)
                  ? (process.env.NEXT_IMAGE_URL + selectedSize.image)
                  : (product?.primary_image ? (process.env.NEXT_IMAGE_URL + product?.primary_image) : '')}
                width="100%"
              />
            </div>
          </div>
        </div> */}
        <div className="relative w-[80%]">
          <Image
            alt="Product image"
            className="object-cover"
            height={450}
            shadow="md"
            src={product?.secondary_image ? (process.env.NEXT_IMAGE_URL + product?.secondary_image) : undefined}
            width="100%"
          />
          <div className="absolute z-10 top-1/2 -right-1/2 -translate-x-1/2 -translate-y-1/2 w-[50%] h-[50%]">
            <Image
              alt="Product image"
              className="object-cover"
              height={275}
              shadow="md"
              src={product?.primary_image ? (process.env.NEXT_IMAGE_URL + product?.primary_image) : undefined}
              width="100%"
            />
          </div>
        </div>
      </div>
      {/* <div className='col-span-6 md:col-span-6'>
        <Card
          isBlurred
          className="border-none bg-white/80 dark:bg-default-100/50 max-full"
          shadow="md"
        >
          <CardBody className="relative">
            <h2>{product?.name ?? 'Pulls'}</h2>
            <p className="text-small text-text-secondary border-b-1 border-b-[#e5eee9] py-3">{product?.description ?? 'The T-Bar aluminium handle shown above features a sleek, modern cylindrical design, offering durability and a comfortable grip. Available in multiple sizes, it’s perfect for cabinets, drawers, and doors, enhancing both style and functionality.'}</p>
            <div className="py-4">
              <p className="mb-2 text-small">{t('select_size')}</p>
              <div className="flex flex-wrap gap-2">
                {sizes.map(sz => (
                  <button
                    key={sz?.id}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-3 py-1 rounded-md border w-[170px] ${selectedSize?.id === sz?.id ? 'border-primary bg-primary/20' : 'border-gray-300 bg-white/50'}`}
                  >
                    {convertlbhValue(sz?.length, sz?.width, sz?.height)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex flex-wrap gap-2 items-center">
                <Select
                  className="max-w-xs"
                  label={t('select_finish')}
                  placeholder={t('select_finish')}
                  labelPlacement='outside'
                  selectedKeys={selectedColor}
                  variant="bordered"
                  onChange={(e) => setSelectedColor && setSelectedColor(e.target.value)}
                >
                  {finishes.map((finish) => (
                    <SelectItem key={finish.id}>{finish.name}</SelectItem>
                  ))}
                </Select>
              </div>
            </div>

            <div className="flex justify-between items-end py-4">
              <div>
                <div className="text-small text-text-secondary">{t('unit_price')}</div>
                <div className="font-medium">${unitPrice.toFixed(2)}</div>
                <div className="text-small text-text-secondary">{t('pieces_per_carton')}</div>
                <div className="font-medium">{piecesPerBox}</div>
              </div>
              <div className="flex flex-col gap-3">

                <Tabs
                  aria-label="Select Qty Type"
                  selectedKey={selectedType}
                  onSelectionChange={(key) => {
                    const value = key.toString();
                    console.log("🚀 ~ preQuantity:", preQuantity);

                    if (value === 'pieces' && preQuantity) {
                      const finalPiece = preQuantity * 100;
                      setPreQuantity(finalPiece);
                    } else if (value === 'cartoons' && preQuantity) {
                      const finalPiece = preQuantity / 100;
                      setPreQuantity(finalPiece);
                    }

                    setSelectedType(value);
                    console.log("🚀 ~ selectedType:", value);
                  }}
                  variant="bordered"
                  color="primary"
                >
                  {qtyType.map((type) => (
                    <Tab key={type.value} title={type.title} />
                  ))}
                </Tabs>

                <div className="flex justify-between items-center gap-2">
                  <CounterInput
                    value={preQuantity}
                    onChange={(v) => {
                      console.log("🚀 ~ v:", v)
                      setPreQuantity(Math.max(1, v))
                    }}
                    min={(selectedType && selectedType === 'pieces') ? 100 : 1}
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-2 items-center">
              <div className="flex items-center gap-3">
                <Button color="primary" variant="shadow" onClick={createCarton} isDisabled={!selectedSize || !selectedColor}>
                  {t('create_carton')}
                </Button>
              </div>
              <div>
                <div className="text-small text-text-secondary">
                  {selectedSize ? `${t('selected_size')}: ${convertlbhValue(selectedSize.length, selectedSize.width, selectedSize.height)}` : t('no_size')}
                </div>
                <div className="text-small text-text-secondary">
                  {(selectedColor && selectedColor != '0') ? `${t('selected_finish')}: ${finishes?.find(f => f.id == selectedColor)?.name}` : t('no_finish')}
                </div>
              </div>
            </div>
          </CardBody>
        </Card>

      </div> */}
      <div className="col-span-6 md:col-span-6">
        <Card
          isBlurred
          className="border-none bg-white/80 dark:bg-default-100/50 max-full"
          shadow="md"
        >
          <CardBody className="relative space-y-6">
            {/* Product Name + Description */}
            <div>
              <h2 className="text-lg font-semibold">{product?.name ?? 'Pulls'}</h2>
              <p className="text-small text-text-secondary border-b border-[#e5eee9] py-3">
                {product?.description ?? 'The T-Bar aluminium handle shown above features a sleek, modern cylindrical design, offering durability and a comfortable grip. Available in multiple sizes, it’s perfect for cabinets, drawers, and doors, enhancing both style and functionality.'}
              </p>
            </div>

            {/* Select Size */}
            <div>
              <p className="mb-2 text-small font-medium">{t('select_size')}</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {sizes.map(sz => (
                  // <button
                  //   key={sz?.id}
                  //   onClick={() => setSelectedSize(sz)}
                  //   className={`px-3 py-1 rounded-md border text-sm transition-all duration-200 ${selectedSize?.id === sz?.id
                  //     ? 'border-primary bg-primary/20 text-primary font-medium'
                  //     : 'border-gray-300 bg-white hover:bg-gray-100'
                  //     }`}
                  // >
                  //   {convertlbhValue(sz?.length, sz?.width, sz?.height)}
                  // </button>
                  <button
                    key={sz?.id}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-3 py-2 rounded-md border text-sm transition-all duration-200 
                      ${selectedSize?.id === sz?.id
                        ? 'border-primary bg-primary/20 text-primary font-medium'
                        : 'border-gray-300 bg-white hover:bg-gray-100'
                      }`}
                  >
                    <div className="flex flex-col leading-tight">
                      <span>{convertlbhValue(sz.length, sz.width, sz.height)}</span>
                      <span className="mt-2">
                        {convertInchValue(sz.length, sz.width, sz.height)}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Select Finish */}
            <div>
              <p className="mb-2 text-small font-medium">{t('select_finish')}</p>
              <Select
                className="max-w-xs"
                placeholder={t('select_finish')}
                selectedKeys={selectedColor}
                variant="bordered"
                onChange={(e) => setSelectedColor && setSelectedColor(e.target.value)}
              >
                {finishes.map((finish) => (
                  <SelectItem key={finish.id}>{finish.name}</SelectItem>
                ))}
              </Select>
            </div>

            {/* Price + Quantity Section */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-t border-gray-200 pt-4">
              {/* Left: Price details */}
              <div className="space-y-1">
                <div className="text-small text-text-secondary">{t('unit_price')}</div>
                <div className="font-semibold text-lg text-black">${unitPrice.toFixed(2)}</div>

                <div className="text-small text-text-secondary">{t('pieces_per_carton')}</div>
                <div className="font-medium text-black">{piecesPerBox}</div>
              </div>

              {/* Right: Quantity + Type */}
              <div className="flex flex-col items-end gap-3">
                {/* <Tabs
                  aria-label="Select Qty Type"
                  selectedKey={selectedType}
                  onSelectionChange={(key) => {
                    const value = key.toString();

                    if (value === 'pieces' && preQuantity) {
                      const finalPiece = preQuantity * 100;
                      setPreQuantity(finalPiece);
                    } else if (value === 'cartoons' && preQuantity) {
                      const finalPiece = preQuantity / 100;
                      setPreQuantity(finalPiece);
                    }

                    setSelectedType(value);
                    console.log("🚀 ~ selectedType:", value);
                  }}
                  variant="bordered"
                  color="primary"
                >
                  {qtyType.map((type) => (
                    <Tab key={type.value} title={type.title} />
                  ))}
                </Tabs> */}

                <CounterInput
                  value={preQuantity}
                  onChange={(v) => setPreQuantity(Math.max(1, v))}
                  min={(selectedType && selectedType === 'pieces') ? 100 : 1}
                />
              </div>
            </div>

            {/* CTA Section */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-4 border-t border-gray-200">
              <Button
                color="primary"
                variant="shadow"
                onClick={createCarton}
                isDisabled={!selectedSize || !selectedColor}
                className="w-full sm:w-auto"
              >
                {t('create_carton')}
              </Button>

              {/* <div className="text-small text-text-secondary space-y-1">
                <div>
                  {selectedSize
                    ? `${t('selected_size')}: ${convertlbhValue(selectedSize.length, selectedSize.width, selectedSize.height)}`
                    : t('no_size')}
                </div>
                <div>
                  {(selectedColor && selectedColor !== '0')
                    ? `${t('selected_finish')}: ${finishes?.find(f => f.id == selectedColor)?.name}`
                    : t('no_finish')}
                </div>
              </div> */}
              <div className="flex flex-wrap items-center gap-3 text-sm">

                {/* Total Pieces */}
                <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-blue-100 text-blue-700">
                  <HiTemplate className="text-base" />
                  {(preQuantity && preQuantity !== 0)
                    ? `${preQuantity * piecesPerBox} ${t('pieces')}`
                    : t('no_finish')}
                </div>

                {/* Selected Size */}
                <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-green-100 text-green-700">
                  <TbResize className="text-base" />
                  {selectedSize
                    ? convertlbhValue(selectedSize.length, selectedSize.width, selectedSize.height)
                    : t('no_size')}
                </div>

                {/* Selected Finish */}
                <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-purple-100 text-purple-700">
                  <MdColorLens className="text-base" />
                  {(selectedColor && selectedColor !== '0')
                    ? finishes?.find(f => f.id == selectedColor)?.name
                    : t('no_finish')}
                </div>

              </div>

            </div>
          </CardBody>
        </Card>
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
                    <h4 className="mb-2">{t('created_cartons')}</h4>
                    <div className="grid grid-cols-1 gap-3">
                      {boxes.map(b => (
                        <div key={b.id} className="flex items-center justify-between gap-3 p-3 border-b-1 border-[#e5eee9] last:border-b-0 bg-white/60 relative">
                          <div className="flex justify-center items-center gap-2">
                            <div className="flex flex-col items-start justify-center gap-2">
                              <div className="text-small text-text-secondary">{t('size')}:</div>
                              <div className="text-small text-text-secondary">{t('finish')}:</div>
                            </div>
                            <div className="flex flex-col items-start justify-center gap-1">
                              <div className="font-medium text-black">{b.size_label}</div>
                              <div className="font-medium text-black">{b.color_name}</div>
                            </div>
                          </div>
                          <div className="flex justify-center items-center gap-2">
                            <div className="flex flex-col items-start justify-center gap-2">
                              <div className="text-small text-text-secondary">{t('total_pieces')}:</div>
                              <div className="text-small text-text-secondary">{t('price_per_piece')}:</div>
                            </div>
                            <div className="flex flex-col items-start justify-center gap-1">
                              <div className="font-medium text-black">{b.total_pieces}</div>
                              <div className="flex items-center gap-2">
                                {/* Original price (crossed out) */}
                                {(unitPrice > effectiveUnitPrice) && <span className="text-gray-500 line-through text-sm">
                                  ${unitPrice.toFixed(2)}
                                </span>}

                                {/* Discounted / Effective price */}
                                <span className="text-black text-sm">
                                  ${effectiveUnitPrice.toFixed(2)}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <IoMdClose className='text-xl text-danger cursor-pointer' onClick={() => {
                              setSelectedType('cartoons');
                              setPreQuantity(1);
                              removeBox(b.id)
                            }} />
                            <div className="flex items-center gap-2">
                              <CounterInput
                                value={b.quantity}
                                onChange={(v) => {
                                  const newQty = selectedType === 'pices' ? Math.max(100, v) : Math.max(1, v);
                                  setBoxes(prev => prev.map(pb => pb.id === b.id ? { ...pb, quantity: newQty, total_pieces: newQty * piecesPerBox } : pb));
                                }}
                                min={(selectedType && selectedType === 'pieces') ? 100 : 1}
                              />
                            </div>
                            <p>{(selectedType && selectedType === 'pieces') ? 'Pieces' : 'Cartoons'}</p>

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
                    <h4 className="mb-2">{t('price_details')}</h4>
                    <div className="space-y-2 mb-3">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="text-small text-text-secondary">{t('subtotal')}</div>
                          <div className="text-small text-text-secondary">{t('based_on_pieces_carton', { piecesPerBox: piecesPerBox })}</div>
                        </div>
                        <div className="font-medium">${subtotal.toFixed(2)}</div>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="text-small text-text-secondary">{t('discount')} {discountPercent > 0 ? `(${(discountPercent * 100).toFixed(0)}%)` : ''}</div>
                        <div className="font-medium text-danger">-${discountAmount.toFixed(2)}</div>
                      </div>
                      {/* don't show effective per-box price here; per-piece discounted price is shown per box */}
                      <div className="flex justify-between items-center border-t-1 border-t-[#e5eee9] pt-2">
                        <div className="font-medium">{t('final_total')}</div>
                        <div className="font-medium">${finalTotal.toFixed(2)}</div>
                      </div>
                      <div className="flex justify-between items-center border-t-1 border-t-[#e5eee9] pt-2">
                        <div className="font-medium">{'Total In Your Cuurency'}</div>
                        <div className="font-medium">{userData?.currencySymbol} {inCurrencyTotal?.toFixed(2)}</div>
                      </div>
                    </div>
                    <Button color="primary" variant="shadow" className="w-full" onClick={handleBuyNow} isDisabled={boxes.length === 0 || isSubmitting}>
                      {isSubmitting ? t('processing') : t('send_order')}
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