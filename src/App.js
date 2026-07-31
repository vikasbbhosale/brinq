import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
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
    return (_jsxs(_Fragment, { children: [_jsx(PageLoader, {}), _jsx(Header, {}), _jsxs("main", { children: [_jsx(Hero, {}), _jsx(Services, {}), _jsx(About, {}), _jsx(Portfolio, {}), _jsx(Testimonials, {}), _jsx(Process, {}), _jsx(CtaBanner, {}), _jsx(Faq, {}), _jsx(Contact, {})] }), _jsx(Footer, {}), _jsx(WhatsAppButton, {}), _jsx(BackToTop, {})] }));
}
export default App;
