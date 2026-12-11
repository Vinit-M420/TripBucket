import './App.css'
import { useState, useEffect, useRef } from 'react';
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from './components/Navbar'
import Hero from './components/Hero';
import Top3 from './components/Top3';
import Login from './components/Login';
import Signup from './components/Signup';
import YourTrips from './components/YourTrips';
import TripContent from './components/TripContent';
import PublicContent from './components/PublicContent';
import Cities from './components/Cities';
import Footer from './components/Footer';
import EditProfile from './components/EditProfile';
import Features from './components/Features';
import { MotionConfig } from 'motion/react';
// import { useNavbarStore } from './store';


function App() {
  const location = useLocation();
  const [token, setToken] = useState<string | null>(localStorage.getItem("token"));
  // const {navbarState, setNavbarState} = useNavbarStore();
  const publicRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleStorageChange = () => {
    const newToken = localStorage.getItem("token");
    setToken(newToken);
    
    // if (newToken && location.pathname === '/') {
    //    <Navigate replace to="/trips" />
    //   // setNavbarState("trip");
    // } else if (!newToken && location.pathname === '/trips') {
    //   <Navigate replace to="/" />
    //   // setNavbarState("hero");
    // }
  };

  window.addEventListener('storage', handleStorageChange); 
   
  const currentToken = localStorage.getItem("token");
  if (currentToken !== token) {
    handleStorageChange();
  }

  return () => {
    window.removeEventListener('storage', handleStorageChange);
  };
 }, [location.pathname, token]); 

  const scrollToRef = (ref: React.RefObject<HTMLDivElement | null>) => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    ref.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="bg-stone-50 min-h-screen">
      <Navbar />
      <main>
      <Routes>
        <Route path="/" element={
          token ? (
            <Navigate replace to="/trips" />
            ) : ( 
            <>
              <Hero scrollToPublic={() => scrollToRef(publicRef)} />
              <Cities />
              <Features />
              {/* The scroll margin is the height of the sticky navbar, so it doesn't cover the title */}
              <div ref={publicRef} className="scroll-mt-16 md:scroll-mt-20"><Top3 /></div>
              <Footer />
            </>        
            )
        } />
        
        <Route path="/login" element={ <Login /> } />
        <Route path="/signup" element={ <Signup /> } />
        
        <Route path="/trips" 
            element={ token
                ?  <YourTrips /> : <Navigate replace to={"/"} /> }/>      

        <Route path="/trip/:tripId" element={ <TripContent /> } />
        <Route path="/public/:shareId" element={ <PublicContent /> } />
        <Route path="/profile" element={ <EditProfile /> } />
      </Routes>
      </main>
    </div>
    </MotionConfig>
  )
}

export default App