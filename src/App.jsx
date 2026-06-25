import { BrowserRouter } from "react-router-dom";
import NavBar from "./components/navbar/Navbar";
import Header from "./pages/Header";
import Partners from "./pages/Partners";
import Properties from "./pages/Properties";
import AboutUs from "./pages/AboutUs";
import Developers from "./pages/Developers";
import Join from "./pages/Join";
import Subscribe from "./pages/Subscribe";
import Footer from "./pages/Footer";

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Header />
      <Partners />
      <Properties />
      <AboutUs />
      <Developers />
      <Join />
      <Subscribe />
      <Footer />
    </BrowserRouter>
  );
}

export default App;
