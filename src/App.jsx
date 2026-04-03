import React,{useEffect} from 'react';
import './App.css';
import Home from'./Components/Home';

import { HashRouter,Routes,Route } from 'react-router-dom';
import Aos from 'aos';
import 'Aos/dist/aos.css';

function App() {
useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);
  return (
    <>
    

       <HashRouter><Routes>
        <Route path="/" element={<Home/>}/>
        
      </Routes></HashRouter>

    </>
  );
}

export default App;