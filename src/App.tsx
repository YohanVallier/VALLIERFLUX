import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { SiteAtmosphere } from './components/layout/SiteAtmosphere';
import { CaseStudyPage } from './components/case-study/CaseStudyPage';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Services } from './components/sections/Services';
import { Experience } from './components/sections/Experience';
import { Contact } from './components/contact/Contact';
import { uiCopy } from './content/ui';
import { LocaleProvider } from './i18n/LocaleProvider';
import { homeRoute, type Route } from './lib/routes';

export interface AppProps {
  route?: Route;
}

function HomePage() {
  return (
    <>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <SiteAtmosphere>
          <About />
          <Skills />
          <Projects />
          <Services />
          <Experience />
          <Contact />
        </SiteAtmosphere>
      </main>
      <Footer />
    </>
  );
}

export function App({ route = homeRoute }: AppProps) {
  const { locale } = route;

  return (
    <LocaleProvider locale={locale}>
      <a className="skip-link" href="#conteudo">
        {uiCopy[locale].skipLink}
      </a>
      {route.kind === 'project' ? <CaseStudyPage projectId={route.projectId} /> : <HomePage />}
    </LocaleProvider>
  );
}

export default App;
