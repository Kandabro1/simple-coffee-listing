import './Card.css';

function Card({ coffee }) {
    return (
        <div className="card">

        {/* Image + badge Popular */}
        <div className="card-image-wrapper">
            <img src={coffee.image} alt={coffee.name} className="card-image" />
            {coffee.popular && (
            <span className="card-badge-popular">Popular</span>
            )}
        </div>

        {/* Nom + Prix */}
        <div className="card-info">
                <div className="card-name-price">
                <h3 className="card-name">{coffee.name}</h3>
                <span className="card-price">{coffee.price}</span>
            </div>

        {/* Note + disponibilité */}
        <div className="card-rating-row">
            {coffee.rating ? (
                <span className="card-rating">
                ⭐ {coffee.rating}
                <span className="card-votes">({coffee.votes} votes)</span>
                </span>
            ) : (
                <span className="card-no-rating">☆ No ratings</span>
            )}

            {!coffee.available && (
                <span className="card-sold-out">Sold out</span>
            )}
            </div>
        </div>

        </div>
    );
}

export default Card;