import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

export function Portfolio () {
    return (
        <div id="#portfolio">
            <div className="header-portfolio">
                <img className="img-fluid" src="/banner.jpg" alt="filaments de lumimère sur un fond bleu" />
            </div>
             <Container className='justify-content-center py-3 mx-auto' style={{ maxWidth:'800px' }}>
                <h2 className='text-center'>Portfolio</h2>
                <p className='text-center'>Voici quelques une de mes réalisation</p>
                <div className='barre-titre mx-auto'></div>
                <Row className='g-2 justify-content-center'>
                    <Col sm={4} className='d-flex'>
                        <CardPortifolio Identifiant="food" File="/portfolio/fresh-food.jpg" Title="Fresh Food" Description="Site de vente de produits frais en ligne" Outil="Site réalisé avec PHP et MySQL"/>
                    </Col>
                    <Col sm={4} className='d-flex'>
                        <CardPortifolio Identifiant="restaurant" File="/portfolio/restaurant-japonais.jpg" Title="Restaurant Akira" Description="Site de vente de produits frais en ligne" Outil="Site réalisé avec WordPress"/>
                    </Col>
                    <Col sm={4} className='d-flex'>
                        <CardPortifolio Identifiant="bien-etre" File="/portfolio/espace-bien-etre.jpg" Title="Espace bien-être" Description="Site de vente de produits frais en ligne" Outil="Site réalisé avec LARAVEL"/>
                    </Col>
                </Row>
                <Row className='g-2 mt-1 mb-5 justify-content-center'>
                    <Col sm={4} className='d-flex'>
                        <CardPortifolio Identifiant="seo" File="/portfolio/seo.jpg" Title="SEO" Description="Amélioration du référencement d'un site e-commerce" Outil="Utilisation des outils SEO"/>
                    </Col>
                    <Col sm={4} className='d-flex'>
                        <CardPortifolio Identifiant="api" File="/portfolio/coder.jpg" Title="Création d'une API" Description="création d'une API RESTFULL publique" Outil="PHP - SYMPHONY"/>
                    </Col>
                    <Col sm={4} className='d-flex'>
                        <CardPortifolio Identifiant="maquette" File="/portfolio/screens.jpg" Title="Maquette d'un site web" Description="Création du prototype d'un site" Outil="Réalisé avec FIGMA"/>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}
    
        
function CardPortifolio ({ Identifiant, File, Title, Description, Outil }) {
    return (
        <Card id={ Identifiant } className="img-fluid 'h-100' p-0 d-flex flex-column justify-content-center survole-card">
        <Card.Img variant="top" src={ File } />
        <Card.Body className="d-flex flex-column align-items-center p-0">
            <Card.Title>{ Title }</Card.Title>
            <Card.Text className='text-center'>
                <small>{ Description }</small>
            </Card.Text>
                <Button className="mb-2" variant="primary">Voir le site</Button>
            <div className="mt-auto w-100 bg-light border p-2 text-center">
                <p>{ Outil }</p>
            </div>
        </Card.Body>
        </Card>
    );
}