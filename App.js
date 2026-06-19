import {Navbar} from "./components/Navbar";
import {Hero} from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Footer from "./components/Footer";
import FloatingSocial from "./components/FloatingSocial";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Education/>
      <Footer />
      <FloatingSocial/>
    </>
  );
}

export default App;