import Benefits from "@/components/Benefits";
import BrisoBox from "@/components/BrisoBox";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import FounderForm from "@/components/FounderForm";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import Routes from "@/components/Routes";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Benefits />
        <BrisoBox />
        <Pricing />
        <Routes />
        <FounderForm />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
