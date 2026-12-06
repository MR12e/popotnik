import { BrowserRouter, Route, Routes } from 'react-router';
import Layout from './layouts/Layout';
import Destinacije from './pages/Destinacije';
import DodajDestinacijo from './pages/DodajDestinacijo';
import Domov from './pages/Domov';
import NiNajdeno from './pages/NiNajdeno';
import PodrobnostiDestinacije from './pages/PodrobnostiDestinacije';
import Prijava from './pages/Prijava';
import Registracija from './pages/Registracija';
import UrediDestinacijo from './pages/UrediDestinacijo';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Domov />} />
          <Route path="destinacije" element={<Destinacije />} />
          <Route path="destinacije/nova" element={<DodajDestinacijo />} />
          <Route path="destinacije/:id" element={<PodrobnostiDestinacije />} />
          <Route path="destinacije/:id/uredi" element={<UrediDestinacijo />} />
          <Route path="prijava" element={<Prijava />} />
          <Route path="registracija" element={<Registracija />} />
          <Route path="*" element={<NiNajdeno />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
