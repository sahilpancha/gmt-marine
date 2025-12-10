import HeroSection from '@/components/home-page-components/HeroSection';
import AboutSection from '@/components/home-page-components/AboutSection';
import ProductCategories from '@/components/home-page-components/ProductCategories';
import FeaturedProducts from '@/components/home-page-components/FeaturedProducts';
import BrandsWorkshop from '@/components/home-page-components/BrandsWorkshop';
import Testimonials from '@/components/home-page-components/Testimonials';
import ContactSection from '@/components/home-page-components/ContactSection';
import FloatingElements from '@/components/home-page-components/FloatingElements';

export default function Home() {
    return (
        <>
            <div className="min-h-screen bg-white">
                {/* 1. Hero Section with Smart Search */}
                <HeroSection />

                {/* 2. About Us + Key Differentiators */}
                <AboutSection />

                {/* 3. Product Categories Visual Grid */}
                <ProductCategories />

                {/* 4. Featured Products / New Arrivals */}
                <FeaturedProducts />

                {/* 5. Brands We Supply + Workshop Capabilities */}
                <BrandsWorkshop />

                {/* 6. Client Testimonials */}
                <Testimonials />

                {/* 7. Contact Us + Quick Inquiry Form */}
                <ContactSection />
            </div>

            {/* Floating Elements: WhatsApp, Get Quote, Scroll to Top */}
            <FloatingElements />
        </>
    );
}