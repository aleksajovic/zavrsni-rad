import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PocetnaStrana from './pages/pocetna';
import Vesti from './pages/vesti';
import Igraci from './pages/igraci';
import IgracDetalji from './pages/igracDetalji';
import Trofeji from './pages/trofeji';
import Kontakt from './pages/kontakt';
import Proizvodi from './pages/proizvodi';
import JednaVest from './pages/jednavest';
import JedanIgrac from './pages/jedanIgrac';
import ScrollToTop from './components/scrollToTop'; 
import LegalInfo from './pages/legalInfo'; 

const Ruta = () => {
    return (
        <Router>
            <ScrollToTop /> 
            <Routes>
                <Route path='/' element={<PocetnaStrana />} />
                <Route path='/vesti' element={<Vesti />} />
                <Route path='/igraci' element={<Igraci />} /> 
                <Route path='/igrac/:id' element={<IgracDetalji />} /> 
                <Route path='/trofeji' element={<Trofeji />} />
                <Route path='/kontakt' element={<Kontakt />} />
                <Route path='/proizvodi' element={<Proizvodi />} /> 
                <Route path='/jednavest/:id' element={<JednaVest />} /> 
                <Route path='/pravna-obavestenja' element={<LegalInfo />} /> {/* 🆕 Nova ruta */}
            </Routes>
        </Router>
    );
}

export default Ruta;