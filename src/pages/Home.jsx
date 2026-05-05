import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import ProgressBar from 'react-bootstrap/ProgressBar';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Profile } from '../components/Profile.jsx';
import { useState } from 'react';

function Homemain () {
  const [Window, setWindow] = useState(false);
  const handleClose = () => setWindow(false);
  const handleShow = () => setWindow(true);

  return (
    <>
    <Card className="bg-dark text-white">
      <Card.Img className="img-fluid" src="/hero-bg.jpg" alt="image de dos de John Doe assis sur une chaise, ecouteurs aux oreilles, dans sa chambre, faisant face à son PC et en train de coder" />
      <Card.ImgOverlay className='d-flex flex-column justify-content-center align-items-center text-center'>
        <Card.Title >
          <h1 className='display-3 fw-semibold'>Bonjour, je suis John Doe</h1>
        </Card.Title>
        <Card.Subtitle>
          <h2 className='fw-semibold mb-4 fs-1'>Développeur web full stack</h2>
        </Card.Subtitle>
        <Button variant="danger" onClick={ handleShow } >En savoir plus</Button>
      </Card.ImgOverlay>
    </Card>
    <Profile Window={ Window } handleClose={ handleClose }></Profile>
    </>
  );
}

function Cardhome1 () {
  return (
    <div className='p-3 h-100'>
      <h3 className='element-underline'>A propos</h3>
      <img className='img-fluid rounded mb-3' src="/john-doe-about.jpg" alt="Card image de moi" />
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
      </p>    
    </div>
  );
}

function Cardhome2 () {
  return (
    <div className='p-3 h-100'>
      <h3 className='element-underline'>Mes compétences</h3>
      <h4 className="mb-2 text-muted">HTML 90%</h4>
      <ProgressBar variant="danger" now={90} />
      <h4 className="mb-2 mt-3 text-muted">CSS3 80%</h4>
      <ProgressBar variant="info" now={80} />
      <h4 className="mb-2 mt-3 text-muted">JAVASCRIPT 70%</h4>
      <ProgressBar variant="warning" now={70} />
      <h4 className="mb-2 mt-3 text-muted">PHP 60%</h4>
      <ProgressBar variant="success" now={60} />
      <h4 className="mb-2 mt-3 text-muted">REACT 50%</h4>
      <ProgressBar now={50} /> 
    </div>
  );
}

// unification des 2 cards pour créer la fonction CardHome
function CardHome () {
  return (
    <div className='container mt-5 mb-5' >
      <Card className='border shadow mx-auto' style={{ maxWidth:'800px' }}>
        <Row className='g-0 align-items-stretch'>
          <Col sm={6} >
            <Cardhome1 />
          </Col>
          <Col sm={6} >
            <Cardhome2 />
          </Col>
        </Row>
      </Card>
    </div>  
  )
}

export const Home = () => (
  <div id="#home">
    <Homemain/>
    <CardHome/>
  </div>
)
