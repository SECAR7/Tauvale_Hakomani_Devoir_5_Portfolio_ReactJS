import { LuPenLine, LuCode, LuSearch } from 'react-icons/lu';
import Card from 'react-bootstrap/Card';
import { Col, Container, Row } from 'react-bootstrap';


export function Services () {
    return (
        <div id="#services">
            <div className="header-portfolio">
                <img className="img-fluid" src="/banner.jpg" alt="filaments de lumimère sur un fond bleu" />
            </div>
            <div className='py-3'>
                <h2 className='text-center'>Mon offre de service</h2>
                <p className='text-center'>Voici les préstations sur lesquelles je peux intervenir</p>
                <div className='barre-titre mx-auto'></div>
                <Container>
                    <Row className='justify-content-center g-3 mt-5 mb-5 mx-auto' style={{ maxWidth:'800px' }}>
                        <Col sm={ 4 } className='d-flex justify-content-center'>
                            <Cardservices IconService={ LuPenLine } TitreService="UX Design" InfosService="L'UX Design est une discipline qui consiste à concevoir des produits (sites web, applications mobiles,logiciels, objets connectés, etc.) en plaçant l'utilisateur au centre des préocupations . L'objectif est de rendre l'expérience utilisateur la plus fluide et agréable possible"/>
                        </Col>
                        <Col sm={ 4 } className='d-flex justify-content-center'>
                            <Cardservices IconService={ LuCode } TitreService="Développement web" InfosService="le développement de sites web consiste à créer des sites internet en utilisant des langages de programmation (HTML, CSS, Javascript, PHP, etc.) et des frameworks (Bootstrap, React, Angular, etc.)"/>
                        </Col>
                        <Col sm={ 4 } className='d-flex justify-content-center'>
                            <Cardservices IconService={ LuSearch } TitreService="Référencement" InfosService="Le Référencement ,naturel (SEO) est une technique qui consiste à optimiser un site web pour le faire remonter dans les resultats des moteurs de recherche (Google, Bing, Yahoo etc.). L'objet est d'attirer un maximimum de visiteurs qualifiés sur le site."/>
                        </Col>
                    </Row>
                </Container>
            </div>
        </div>
    )
}

function Cardservices ({ IconService, TitreService, InfosService }) {
  return (
    <Card style={{ width: '18rem' }} className='mb-1 px-2 h-100'>
        <div className='text-primary mb-3 text-center' style={{ fontSize: '3rem' }}>
            <IconService/>
        </div>
        <Card.Body className='p-0 d-flex flex-column'>
            <Card.Title className='text-center'>{ TitreService }</Card.Title>
            <Card.Text className='text-center'>
            { InfosService }
            </Card.Text>
        </Card.Body>
    </Card>
  )
}