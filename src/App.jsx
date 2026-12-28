import { Route, Routes } from 'react-router';
import { Homepage } from './pages/Homepage';
import { Error404 } from './pages/Error404';
import { Footer } from './components/Footer';
import './App.css'

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Homepage/>}/>
        <Route path='*' element={<Error404/>}/>
      </Routes>

      <Footer />
    </>
  )
}

export default App
