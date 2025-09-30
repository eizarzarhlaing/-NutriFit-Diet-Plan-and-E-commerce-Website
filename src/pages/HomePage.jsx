import HeroSection from "../layout/HeroSection"
import FeaturesSection from "../layout/FeaturesSection"
import StatsSection from "../layout/StatsSection"
import DietPlansSection from "../pages/DietPlansPage"
import TestimonialCarousel from "../layout/TestimonialCarousel"
import NewsletterSection from "../layout/NewsletterSection"
const HomePage = () => {
    return (
        <>
            <HeroSection />
            <FeaturesSection />
            <StatsSection />
            <TestimonialCarousel />
            {/*<ProductsSection />*/}
            <NewsletterSection />
        </>
    );
};
export default HomePage