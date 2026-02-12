import React from 'react';
import { BrowserRouter as Router, Routes, Route,} from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import HomePage from './pages/Homepage';
import About from './pages/About';
import Service from './pages/Service';
import CalendarDetails from './pages/CalendarDetails';
import AlbomDetails from './pages/AlbomDetails';
import Contacts from './pages/Contacts';
import Tariffs from './pages/Tariffs';




function App() {
 
  return (
  <AnimatePresence>
 <Router>
  <Routes>
    <Route path='/Homepage' element={< HomePage/>}/>
     <Route path='/About' element={< About/>}/>
       <Route path='/Service' element={< Service/>}/>
         <Route path='/calendar/:id' element={< CalendarDetails/>}/>
          <Route path='/albom/:id' element={< AlbomDetails/>}/>
          <Route path='/Contacts' element={< Contacts/>}/>
            <Route path='/Tariffs' element={< Tariffs/>}/>
  </Routes>
 </Router>
  </AnimatePresence>

  )
}

export default App;
