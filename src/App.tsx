
import { Header } from './component/brinq/Header';
import { Hero } from './component/brinq/Hero';
import { Services } from './component/brinq/Services';
import { About } from './component/brinq/About';
import { Portfolio } from './component/brinq/Portfolio';
import { Testimonials } from './component/brinq/Testimonials';
import { Process } from './component/brinq/Process';
import { CtaBanner } from './component/brinq/CtaBanner';
import { Faq } from './component/brinq/Faq';
import { Contact } from './component/brinq/Contact';
import { Footer } from './component/brinq/Footer';
import { WhatsAppButton } from './component/brinq/WhatsAppButton';
import { BackToTop } from './component/brinq/BackToTop';
import { PageLoader } from './component/brinq/PageLoader';

function App() {
  return (
    <>
      <PageLoader />
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Portfolio />
        <Testimonials />
        <Process />
        <CtaBanner />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}

export default App;
