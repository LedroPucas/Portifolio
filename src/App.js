
import './App.css';
import Header from './elements/header';
import Home from './pages/home/home';
import About from './pages/about/about';
import Qualifications from './pages/qualifications/page';
import Creations from './pages/creations/creations';
import Contact from './pages/contact/contact';
import Footer from './elements/footer/footer';

function App() {
  return (
    <>
      <Header />
      <Home />
      <About />
      <Qualifications />
      <Creations />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
