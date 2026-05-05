import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link as ScrollLink } from 'react-scroll';

export function Barrenavigation () {
  return (
    <Navbar expand="lg" bg="dark" data-bs-theme="dark" fixed="top">
      <Container>
        <Navbar.Brand>JOHN DOE</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="align-items-lg-center ms-lg-auto align-items-start ms-0">
            <Scroll Menu="#home" Listmenu="HOME"/>
            <Scroll Menu="#services" Listmenu="SERVICES"/>
            <Scroll Menu="#portfolio" Listmenu="PORTFOLIO"/>
            <Scroll Menu="#contact" Listmenu="CONTACT"/>
            <Scroll Menu="#mentions-legales" Listmenu="MENTIONS LEGALES"/>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>   
  )
}

function Scroll ({ Menu, Listmenu }) {
  return (
    <ScrollLink to={ Menu } spy={true} smooth={true} offset={-70} duration={500} className='nav-link header' activeClass="active">
      <span className='text-uppercase mb-0' style={{ cursor:'pointer' }}>{ Listmenu }</span>
    </ScrollLink>
  )
}