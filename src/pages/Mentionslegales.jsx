import { Container } from 'react-bootstrap';
import Accordion from 'react-bootstrap/Accordion';
import { LuGlobe, LuMail, LuMap, LuMapPin, LuSmartphone } from 'react-icons/lu';


export function MentionsLegales () {
  return (
    <Accordion className='rounded overflow-hidden' id="#mentions-legales">
      <h2 className='text-center'>Mentions Légales</h2>
      <div className='barre-titre mx-auto'></div>
      <Container>
        <div style={{ maxWidth:'800px' }} className='mx-auto'>
          <Accordion.Item eventKey="0">
            <Accordion.Header>Editeur du site</Accordion.Header>
            <Accordion.Body>
              <Coordonnes/>
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="1">
            <Accordion.Header>Hébergeur</Accordion.Header>
            <Accordion.Body>
              <Hebergeur/>
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="2">
            <Accordion.Header>Crédits</Accordion.Header>
            <Accordion.Body>
              <Credits/>
            </Accordion.Body>
          </Accordion.Item>
        </div>
      </Container>
    </Accordion>   
  )
}

export function Coordonnes () {
    return (
        <>
            <h4 className='d-flex align-items-center'>John Doe</h4>
            <p className='m-0 d-flex align-items-center'><LuMap className='me-1'/>40 rue Laure Diebold</p>
            <p className='m-0 d-flex align-items-center'><LuMapPin className='me-1'/>69009 Lyon, France</p>
            <p className='m-0 d-flex align-items-center'><LuSmartphone className='me-1'/>10 20 30 40 50</p>
            <p className='m-0 d-flex align-items-center'><LuMail className='me-1'/>john.doe@gmail.com</p>
        </>
    )
}

function Hebergeur () {
    return (
        <>
            <h4>alwaysdata</h4>
            <p className='m-0'>91 Rue du Faubourg Saint-Honoré, 75008 Paris</p>
            <div className='d-flex align-items-center text-start mt-2'>
              <LuGlobe className='me-1'/>
              <a className='m-0' href="https://www.alwaysdata.com/fr/" target='_blank' rel="noreferrer">www.alwaysdata.com</a>
            </div> 
        </>
    )
}

function Credits () {
    return (
        <>
            <p className='m-0 mb-1'>Ce site a été réalisé par John Doe, étudiant au <a href="https://www.centre-europeen-formation.fr/formations/" target="_blank" rel="noreferrer">Centre Européen de formation</a></p>
            <p className='m-0 mb-1 fst-italic'>Les images utilisés sur ce site sont libres de droits et ont été obtenues sur le site <a href="https://pixabay.com/fr/" target="_blank" rel="noreferrer">Pixabay</a></p>
            <p className='m-0 mb-1'>Le favicon de ce site a été fournie par <a href="https://www.magnific.com/search?format=search&iconType=standard&last_filter=query&last_value=John+doe+Icons+erstelt+von+Freepik+-+Flaticon&query=John+doe+Icons+erstelt+von+Freepik+-+Flaticon&type=icon" target="_blank" rel="noreferrer">John doe Icons erstelt von Freepik - Flaticon</a></p>
        </>
    )
}