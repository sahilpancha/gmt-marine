// "use client";

// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Pagination, Autoplay } from "swiper/modules";

// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";
// import Link from "next/link";

// import { useEffect, useState } from "react";
// import { Button } from "@heroui/react";
// import { FaArrowRight, FaArrowLeft } from "react-icons/fa6";


// export default function BannerSlider({ banners }: any) {
//     const [isMobile, setIsMobile] = useState(false);

//     useEffect(() => {
//         // Runs only on client
//         const checkMobile = () => {
//             setIsMobile(window.innerWidth < 768);
//         };

//         checkMobile(); // Run on mount

//         window.addEventListener("resize", checkMobile);
//         return () => window.removeEventListener("resize", checkMobile);
//     }, []);
//     console.log("🚀 ~ BannerSlider ~ banners:", banners)
//     return (
//         <div className="relative sm:bg-contain bg-cover bg-no-repeat " style={{ backgroundImage: 'url("/img/banner-bg2.png")' }}>

//             <div className="">
//                 {/* <Swiper className="md:!pb-20 rounded-2xl !px-2 !pb-8 !pt-2" */}
//                 <Swiper className="md:!pb-20 "
//                     modules={[Navigation, Pagination, Autoplay]}
//                     loop={true}
//                     spaceBetween={10}
//                     // autoplay={{ delay: 5000, disableOnInteraction: false }}
//                     pagination={{
//                         el: ".custom-pagination",
//                         clickable: true,
//                         bulletClass: "custom-bullet",
//                         bulletActiveClass: "custom-bullet-active",
//                     }}
//                     navigation={{ nextEl: ".custom-next", prevEl: ".custom-prev" }}
//                 >

//                     {banners.data?.map((banner: any) => {
//                         const mainBanner = isMobile ? banner.mobileBanner : banner.banner
//                         return (
//                             <SwiperSlide key={banner?.id} className="rounded-4xl !h-auto  sm:!min-h-[480px]">
//                                 <div
//                                     //   style={{ backgroundImage: `url(${process.env.NEXT_PUBLIC_IMAGE_URL + mainBanner})` }}
//                                     style={{ backgroundImage: `url(${mainBanner})` }}
//                                     // className="w-full h-full sm:px-0 sm:py-0 px-5 py-25 bg-no-repeat bg-cover  bg-right rounded-4xl"
//                                     className="w-full h-full sm:px-0 sm:py-0  bg-no-repeat bg-cover  bg-right "
//                                 >
//                                 </div>
//                             </SwiperSlide>
//                         )
//                     })}


//                     {/* Custom Navigation Arrows */}


//                     {/* <div className="custom-pagination flex gap-2  z-10 relative xl:!-top-20 md:!-top-8 !-top-15 sm:pl-13 justify-center sm:justify-start" /> */}
//                     {/* <div className="custom-pagination flex gap-2  z-10 relative xl:!-top-20 md:!-top-8 !-top-15 sm:pl-13 justify-center sm:justify-start" /> */}
//                 </Swiper>
//                 <div className=" relative  md:-top-15 top-0 z-10">
//                     <div className="custom-prev border-2  border-white text-white absolute md:-bottom-0 bottom-2 right-42 z-10 cursor-pointer bg-[#709547] shadow-lg w-12 h-12 rounded-sm flex items-center justify-center -rotate-45  hover:bg-gray-100 hover:text-primary transition-all">
//                         <FaArrowLeft className=" rotate-45 " />
//                     </div>
//                     <div className="custom-next border-2 border-white text-white absolute md:-bottom-0 bottom-1 right-20 z-10 cursor-pointer bg-[#709547] shadow-lg w-12 h-12 rounded-sm rotate-45  flex items-center justify-center hover:bg-gray-100 hover:text-primary transition-all">
//                         <FaArrowRight className="-rotate-45" />
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }

"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { useEffect, useState } from "react";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa";


export default function BannerSlider({ banners }: any) {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    return (
        <div
            className="relative group overflow-hidden sm:bg-contain bg-cover bg-no-repeat"
            style={{ backgroundImage: 'url("/img/banner-bg2.png")' }}
        >
            <Swiper
                className=""
                modules={[Navigation, Pagination, Autoplay]}
                loop={true}
                spaceBetween={10}
                pagination={{
                    el: ".custom-pagination",
                    clickable: true,
                    bulletClass: "custom-bullet",
                    bulletActiveClass: "custom-bullet-active",
                }}
                navigation={{ nextEl: ".custom-next", prevEl: ".custom-prev" }}
                autoplay={{
                    delay: 10000, // 10 seconds
                    disableOnInteraction: false, // continue autoplay after user interaction
                }}
            >
                {banners.data?.map((banner: any) => {
                    const mainBanner = isMobile ? banner.mobileBanner : banner.banner;
                    return (
                        <SwiperSlide
                            key={banner?.id}
                            className=" !h-auto sm:!min-h-[480px] relative"
                        >
                            <div
                                style={{ backgroundImage: `url(${mainBanner})` }}
                                className="w-full h-full bg-no-repeat bg-cover bg-center transition-transform duration-500 "
                            ></div>
                        </SwiperSlide>
                    );
                })}

                {/* Hover-visible navigation arrows */}
                <div className="absolute inset-0 z-20 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500 px-6">
                    {/* Left arrow */}
                    <div className="custom-prev text-black hover:scale-110 transition-transform duration-300 cursor-pointer">
                        <FaChevronLeft className="text-4xl drop-shadow-md" />
                    </div>

                    {/* Right arrow */}
                    <div className="custom-next text-black hover:scale-110 transition-transform duration-300 cursor-pointer">
                        <FaChevronRight className="text-4xl drop-shadow-md" />
                    </div>
                </div>
            </Swiper>
        </div>
    );
}
