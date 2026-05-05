// Modal indiquant le profile Github de John Doe

import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { FaBox, FaMapMarkerAlt, FaUser, FaUsers } from 'react-icons/fa';
import '../App.css';
import { Row, Col, Container } from 'react-bootstrap';

export function Profile ({ Window, handleClose }) {
  return (
    <Modal
      show={Window} onHide={handleClose} centered data-bs-theme='dark'>
      <Modal.Header closeButton>
        <Modal.Title>Mon profil Github</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <CardProfile/>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>fermer</Button> 
      </Modal.Footer>
    </Modal>
  );
}

function CardProfile () {
  return (
    <Container fluid>
      <Row className='align-items-start'>
        <Col md={6} className='text-center p-3'>
          <img src="/doraemon.png" alt="image de profile" className='img-fluid' />
        </Col>
        <Col md={6} className='p-3'>
          <p><FaUser className='me-2' /><span className='style-johndoe'>John Doe</span></p><hr/>
          <p><FaMapMarkerAlt className='me-2' />Lyon France</p><hr/>
          <p><FaBox className='me-2' />Repositories : 1</p><hr/>
          <p><FaUsers className='me-2' />Followers : 16</p><hr/>
          <p><FaUsers className='me-2' />Following : 0</p>
        </Col>
      </Row>
    </Container>
  );
}