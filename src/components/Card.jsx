

import './Card.css';


export default function Card({ imageSrc, title, description }) {
    return (
        <div className="card">
            
            <img src={imageSrc} alt={title} className="card-image" />
            <div className="card-content">
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
        </div>
    );
}