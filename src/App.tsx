import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { CaseStudyPage } from './components/case-study/CaseStudyPage';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Services } from './components/sections/Services';
import { Experience } from './components/sections/Experience';
import { Contact } from './components/contact/Contact';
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
        <About />
        <Skills />
        <Projects />
        <Services />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export function App({ route = homeRoute }: AppProps) {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      {route.kind === 'project' ? <CaseStudyPage projectId={route.projectId} /> : <HomePage />}
    </>
  );
}

export default App;
