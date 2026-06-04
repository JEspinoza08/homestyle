import { Navbar } from "@/components/home/Navbar";
import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { Categories } from "@/components/home/Categories";
import { Products } from "@/components/home/Products";
import { Customization } from "@/components/home/Customization";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Projects } from "@/components/home/Projects";
import { Testimonials } from "@/components/home/Testimonials";
import { Process } from "@/components/home/Process";
import { Faq } from "@/components/home/Faq";
import { Contact } from "@/components/home/Contact";
import { Footer } from "@/components/home/Footer";
import { WhatsAppButton } from "@/components/home/WhatsAppButton";

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Categories />
        <Products />
        <Customization />
        <WhyChooseUs />
        <Projects />
        <Testimonials />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
