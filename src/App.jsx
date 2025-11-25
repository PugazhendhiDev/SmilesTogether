import React, { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router";
import ScrollToTop from "./utils/scrollToTop";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Logo from "./assets/logo.png";
import Home from "./pages/home";
import About from "./pages/about";
import Volunteer from "./pages/volunteer";

function App() {
  const [loader, setLoader] = useState(true);
  const location = useLocation();

  useEffect(() => {
    setLoader(true);
    setTimeout(() => {
      setLoader(false);
    }, 1000);
  }, [location.pathname]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = Array.from(hiddenElements).indexOf(entry.target);
          entry.target.style.transitionDelay = `${index * 0.01}s`;
          entry.target.classList.add('show');
        }
      });
    });

    const hiddenElements = document.querySelectorAll('.hide');
    hiddenElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [loader]);

  return (
    <>
      {loader ?
        <div className="bg-gray-200 w-full h-screen flex flex-col gap-4 justify-center items-center">
          <img className="w-40 animate-pulse" src={Logo} />
        </div>
        :
        <>
          <ScrollToTop />
          <Navbar />
          <Routes>
            <Route path="/" index element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/volunteer" element={<Volunteer />} />
          </Routes>
          <Footer />
        </>
      }
    </>
  );
}

export default App;
