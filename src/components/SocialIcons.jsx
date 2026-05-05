import '../App.css';

// Composant pour les icones de reseaux sociaux dans le Footer
export const SocialIcons = ({ Icon, Url }) => (
    <a href= {Url} target="_blank" rel="noreferrer" className="me-3 text-dark icon"><Icon size={25}/></a>
)
    