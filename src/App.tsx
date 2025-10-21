import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import FeaturedWork from './components/FeaturedWork';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-neutral-900">
      <Hero />
      <About />
      <Portfolio />
      <Services />
      <FeaturedWork />
      <Blog />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
