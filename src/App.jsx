import { BrowserRouter, Routes, Route} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from './components/Footer';

import Home from "./pages/Home";
import About from "./pages/About";
import Visit from "./pages/Visit";
import Sermons from "./pages/Sermons";
import Events from "./pages/Events";
import GetInvolved from "./pages/GetInvolved";
import Give from "./pages/Give";
import Contact from "./pages/Contact";


function App() {
  return(
    <BrowserRouter basename={import.meta.env.BASE_URL}>
    <Navbar />

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/visit" element={<Visit />} />
      <Route path="/sermons" element={<Sermons />} />
      <Route path="/events" element={<Events />} />
      <Route path="/get-involved" element={<GetInvolved />} />
      <Route path="/give" element={<Give />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>

    <Footer />
    </BrowserRouter>
  );
}

export default App;
