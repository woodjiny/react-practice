
import './Banner.css';
import bannerImage from '../assets/images/banner2.jpg'
import image3 from '../assets/images/banner3.jpg'
import image4 from '../assets/images/banner4.jpg'

import {useState, useEffect} from 'react';

const images = [ bannerImage, image3, image4];

export default function Banner() {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 5000); 

        return () => clearInterval(interval); // Limpia el intervalo al desmontar el componente
    }, []);

    const handleImageClick = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    };

    return (
     <div className="banner-container">
        <div 
            className="banner" 
            style={{ backgroundImage: `url(${images[currentImageIndex]})` }}
            onClick={handleImageClick}
        >
            
            <div className="banner-content">
                <h1>Bienvenido a Olvos</h1>
                <p>Descubre los mejores platillos a precios increíbles</p>
                <button className="explore-button">Reserva ahora</button>
            </div>
            
        </div>
        
        
     </div>

    );
}