import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout.jsx';
import Lista from './components/Lista.jsx';
import Uj from './components/Uj.jsx';
import Szerkeszt from './components/Szerkeszt.jsx';

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route path="lista" element={<Lista />} />
            <Route path="uj" element={<Uj />} />
            <Route path="szerkeszt" element={<Szerkeszt />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
