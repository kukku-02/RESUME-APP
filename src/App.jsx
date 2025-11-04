

import './App.css'
import Header from './Components/Header';
import Footer from './Components/Footer';
import { Route, Routes } from 'react-router-dom';
import Landingpage from './Pages/Landingpage'
import Resumegenerator from './Pages/Resumegenerator'
import Forms from './Pages/Forms'
import History from './Pages/History'
import Pagenot from './Pages/Pagenot';


function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path='' element={<Landingpage />} />
        <Route path='/resume-generator' element={<Resumegenerator />} />
        <Route path='/forms' element={<Forms />} />
        <Route path='/history' element={<History />} />
        <Route path='/*' element={<Pagenot />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
