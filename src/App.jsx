
import './App.css';
import { Portfolio } from './pages/Portfolio.jsx';
import { Home } from './pages/Home.jsx';
import { Barrenavigation } from './components/Barrenavigation.jsx';
import { Footer } from './components/Footer.jsx';
import { BrowserRouter as Router } from 'react-router-dom';
import { Services } from './pages/Services.jsx';
import { Contact } from './pages/Contact.jsx';
import { MentionsLegales } from './pages/Mentionslegales.jsx';

function App () { 
  return (
    <Router>
      <div className='d-flex flex-column'>
        <header>
          <Barrenavigation/>
        </header>
        <main className='flex-grow-1'>
          <section id="home">
            <Home/>
          </section>
          <section id="services">
            <Services/>
          </section>
          <section id="portfolio">
            <Portfolio/>
          </section>
          <section id="contact">
            <Contact/>
          </section>
          <section id="mentions-legales" style={{ marginBottom:'50px' }}>
            <MentionsLegales/>
          </section>
        </main>
        <Footer/>
      </div> 
    </Router>
  )
}

export default App
