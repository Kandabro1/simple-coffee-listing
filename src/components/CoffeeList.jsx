import { useState, useEffect } from 'react';
import Card from './Card';
import './CoffeeList.css';

function CoffeeList() {
    const [coffees, setCoffees] = useState([]);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetch('https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/4-frontend-libaries/challenges/group_1/data/simple-coffee-listing-data.json')
        .then(response => response.json())
        .then(data => setCoffees(data))
        .catch(error => console.error('Erreur fetch:', error));
    }, []);

    const displayedCoffees = filter === 'all'
        ? coffees
        : coffees.filter(coffee => coffee.available);

    return (
        <div className="coffee-list-container">

        {/* En-tête */}
        <div className="coffee-header">
            <h1 className="coffee-title">Our Collection</h1>
            <p className="coffee-subtitle">
                Introducing our Coffee Collection, a selection of unique coffees <br />
                from different roast types and origins, expertly roasted in small <br />
                batches and shipped fresh weekly.
            </p>
        </div>

        {/* Boutons filtre */}
        <div className="coffee-filters">
            <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
            >
            All Products
            </button>
            <button
            className={`filter-btn ${filter === 'available' ? 'active' : ''}`}
            onClick={() => setFilter('available')}
            >
            Available Now
            </button>
        </div>

        {/* Grille de cartes */}
        <div className="coffee-grid">
            {displayedCoffees.map(coffee => (
            <Card key={coffee.id} coffee={coffee} />
            ))}
        </div>

    </div>
    );
}

export default CoffeeList;