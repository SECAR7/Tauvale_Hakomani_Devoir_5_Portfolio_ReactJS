import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { HashLink as Link } from 'react-router-hash-link';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { SocialIcons } from './SocialIcons';

export function Footer () {
  return (
    <div className="style-footer">
        <Container style={{ maxWidth:'800px' }}>
            <Row>
                <Col sm={4}> 
                    <h5>John Doe</h5>
                    <p>40 rue Laure Diebold <br />
                    69009 Lyon, France <br />
                    10 20 30 40 50 <br />
                    john.doe@gmail.com
                    </p>
                    <div className='d-flex mt-3 mb-3'>
                        {/* Injection du composant SocialIcons */}
                        <SocialIcons Icon={ FaGithub } Url="https://github.com" />
                        <SocialIcons Icon={ FaLinkedin } Url="https://linkedin.com" />
                        <SocialIcons Icon={ FaTwitter } Url="https://twitter.com" />
                    </div>
                </Col>
                <Col sm={4}>
                    <h5>Liens utiles</h5>
                    <ul className='list-unstyled'>    
                        <li><Link smooth to="#home" className='text-white text-decoration-none survole-footer'>Accueil</Link></li>
                        <li><Link smooth to="#services" className='text-white text-decoration-none survole-footer'>Services</Link></li>
                        <li><Link smooth to="#portfolio" className='text-white text-decoration-none survole-footer'>Portfolio</Link></li>
                        <li><Link smooth to="#contact" className='text-white text-decoration-none survole-footer'>Me contacter</Link></li>
                        <li><Link smooth to="#mentions-legales" className='text-white text-decoration-none survole-footer'>Mentions légales</Link></li>
                    </ul>
                </Col>
                <Col sm={4}>
                    <h5>Mes dernières realisations</h5>
                    <ul className='list-unstyled'>
                        <li><Link smooth to="#food" className='text-white text-decoration-none survole-footer'>Fresh food</Link></li>
                        <li><Link smooth to="#restaurant" className='text-white text-decoration-none survole-footer'>Restaurant Akira</Link></li>
                        <li><Link smooth to="#bien-etre" className='text-white text-decoration-none survole-footer'>Espace bien-être</Link></li>
                        <li><Link smooth to="#seo" className='text-white text-decoration-none survole-footer'>SEO</Link></li>
                        <li><Link smooth to="#api" className='text-white text-decoration-none survole-footer'>Création d'une API</Link></li>
                        <li><Link smooth to="#maquette" className='text-white text-decoration-none survole-footer'>Maquette d'un site</Link></li>
                    </ul> 
                </Col>
            </Row>
        </Container>
    </div>
  );
}

