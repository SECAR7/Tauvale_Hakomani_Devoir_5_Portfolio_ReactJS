import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { Coordonnes } from './Mentionslegales';
import { Col, Row } from 'react-bootstrap';

export function Contact () {
    return (
        <div className='container py-3' id="#contact">
            <h2 className='text-center'>Contact</h2>
            <p className='text-center'>Pour me contacter en vue d'un entretien ou d'une future collaboration, merci de remplir le formulaire de contact</p>
            <div className='barre-titre mx-auto'></div>
            <Row className='g-0 border shadow p-3 justify-conent-center mt-4 mx-auto align-items-stretch' style={{ maxWidth:'800px' }}>
                <Col sm={6}>
                    <FormContact1/>
                </Col>
                <Col sm={6}>
                    <FormContact2/>
                </Col>    
            </Row>
        </div>
    )
}

function FormContact1 () {
    return (
        <Form className='h-100 mt-3'>
            <h3 className='element-underline'>Formulaire de contact</h3>
            <Form.Group className="mb-1" controlId="contactNom">
                <Form.Control type="text" placeholder="Votre nom" />
            </Form.Group>
            <Form.Group className="mb-1" controlId="contactEmail">
                <Form.Control type="email" placeholder="Votre adresse email" />
            </Form.Group>
            <Form.Group className="mb-1" controlId="contactTelephone">
                <Form.Control type="tel" placeholder="Votre numéro de téléphone" />
            </Form.Group>
            <Form.Group className="mb-1" controlId="contactSujet">
                <Form.Control type="text" placeholder="Sujet" />
            </Form.Group>
            <Form.Group className="mb-1" controlId="contactMessage">
                <Form.Control as="textarea" rows={9} placeholder="Message" />
            </Form.Group>
            <div className='text-center'>
                <Button variant="primary" type="submit" className='mx-auto'>Envoyer</Button>
            </div> 
        </Form>
    )
}

function FormContact2 () {
    return (
        
            <div className='h-100 p-3'>
                <h3 className='element-underline'>Mes coordonnés</h3>
                <Coordonnes/>
                <div className='map-container mt-2'>
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2542.848860483799!2d4.797010283506378!3d45.77873436741326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47f4eb65edac5b3f%3A0xe01c47049cb2e2b9!2s40%20Rue%20Laure%20Diebold%2C%2069009%20Lyon!5e0!3m2!1sfr!2sfr!4v1778017243084!5m2!1sfr!2sfr" width="100%" height="300" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
                     style={{ border:0 }}></iframe>
                </div>
            </div>  
    )
}