"use client"
import { Card, CardHeader, CardFooter, Image } from "@heroui/react";
import { useTranslations } from "next-intl";

const CardExamples = () => {
    const t = useTranslations()
    return (
        <div className="w-full gap-4 grid grid-cols-12 grid-rows-2 px-8">
            <Card className="col-span-12 sm:col-span-4 h-[300px] group overflow-hidden">
                <Image
                    removeWrapper
                    alt="Card background"
                    className="z-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    src="/product.jpeg"
                />
                <CardFooter className="absolute z-10 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-gradient-to-t from-black/80 via-black/60 to-transparent backdrop-blur-sm flex-col items-start w-full p-4">
                    <p className="text-tiny text-white/80 uppercase font-bold">{t('card_1_title')}</p>
                    <h4 className="text-white font-medium text-large">{t('card_1_desc')}</h4>
                </CardFooter>
            </Card>

            <Card className="col-span-12 sm:col-span-4 h-[300px] group overflow-hidden">
                <Image
                    removeWrapper
                    alt="Card background"
                    className="z-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    src="/image_9.jpg"
                />
                <CardFooter className="absolute z-10 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-gradient-to-t from-black/80 via-black/60 to-transparent backdrop-blur-sm flex-col items-start w-full p-4">
                    <p className="text-tiny text-white/80 uppercase font-bold">{t('card_2_title')}</p>
                    <h4 className="text-white font-medium text-2xl">{t('card_2_desc')}</h4>
                </CardFooter>
            </Card>

            <Card className="col-span-12 sm:col-span-4 h-[300px] group overflow-hidden">
                <Image
                    removeWrapper
                    alt="Card background"
                    className="z-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    src="/generate_product.jpeg"
                />
                <CardFooter className="absolute z-10 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-gradient-to-t from-black/80 via-black/60 to-transparent backdrop-blur-sm flex-col items-start w-full p-4">
                    <p className="text-tiny text-white/80 uppercase font-bold">{t('card_3_title')}</p>
                    <h4 className="text-white font-medium text-2xl">{t('card_3_desc')}</h4>
                </CardFooter>
            </Card>

            <Card className="w-full h-[300px] col-span-12 sm:col-span-5 group overflow-hidden">
                <Image
                    removeWrapper
                    alt="Card example background"
                    className="z-0 w-full h-full scale-125 -translate-y-6 object-cover transition-transform duration-300 group-hover:scale-150"
                    src="/handal-banner.webp"
                />
                <CardFooter className="absolute z-10 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-gradient-to-t from-black/80 via-black/60 to-transparent backdrop-blur-sm flex-col items-start w-full p-4">
                    <p className="text-tiny text-white/80 uppercase font-bold">{t('card_4_title')}</p>
                    <h4 className="text-white font-medium text-2xl">{t('card_4_desc')}</h4>
                </CardFooter>
            </Card>

            <Card className="w-full h-[300px] col-span-12 sm:col-span-7 group overflow-hidden">
                <Image
                    removeWrapper
                    alt="Relaxing app background"
                    className="z-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    src="/hover_generate_product.png"
                />
                <CardFooter className="absolute z-10 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-gradient-to-t from-black/80 via-black/60 to-transparent backdrop-blur-sm flex-col items-start w-full p-4">
                    <p className="text-tiny text-white/80 uppercase font-bold">{t('card_5_title')}</p>
                    <h4 className="text-white font-medium text-2xl">{t('card_5_desc')}</h4>
                </CardFooter>
            </Card>
        </div>
    )
}

export default CardExamples