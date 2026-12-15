import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import Problems from "@/components/home/Problems";
import Offers from "@/components/home/Offers";
import ServiceCatalog from "@/components/home/ServiceCatalog";
import IndustryGrid from "@/components/home/IndustryGrid";
import Process from "@/components/home/Process";
import WhyUs from "@/components/home/WhyUs";
import PortfolioPreview from "@/components/home/PortfolioPreview";
import FaqSection from "@/components/home/FaqSection";
import FinalCta from "@/components/home/FinalCta";
import { Seo } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <Seo
        title="Digital Broadways — AI-Powered Digital Solutions, Website Development & Business Automation"
        description="Digital Broadways builds customer-generating websites, AI automation and custom business systems for small and growing businesses. Websites, landing pages, CRM, chatbots and workflow automation. Based in Lucknow, Uttar Pradesh — serving clients across India."
        path="/"
      />
      <Hero />
      <Marquee />
      <Problems />
      <Offers />
      <ServiceCatalog />
      <IndustryGrid />
      <Process />
      <WhyUs />
      <PortfolioPreview />
      <FaqSection />
      <FinalCta />
    </>
  );
}
