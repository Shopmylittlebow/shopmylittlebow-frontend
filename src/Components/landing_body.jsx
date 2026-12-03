import React from 'react';
import '../Styles/landing_body.css';

// import adultClips from '../assets/adult-clips.webp';
// import childClips from '../assets/child-clips.webp';
// import stationary from '../assets/stationary.webp';
// import littleBows from '../assets/little-bows.webp';

import adultClips from '../assets/adult_clips.png'
import childClips from '../assets/child_clips.png'
import stationary from '../assets/stationary.png'
import littleBows from '../assets/little_bows.png'

const LandingBody = () => {

    const products = [
        {
            id: 1,
            name: "Adult clips",
            image: adultClips,
            description: "Elegant and stylish hair clips to complement your everyday look and special occasions"
        },
        {
            id: 2,
            name: "Child clips",
            image: childClips,
            description: "Cute and colourful hair clips to add a playful touch to your little one's hairstyle"
        },
        {
            id: 3,
            name: "Stationary items",
            image: stationary,
            description: "Adorable and creative stationery essentials to make learning and writing more fun"
        },
        {
            id: 4,
            name: "Little bows",
            image: littleBows,
            description: "Charming little bows that add a touch of sweetness and style to every outfit"
        }
    ];

    return (
        <section className="landing-body">

            <div className="landing-body-heading">
                <p>Shop our products</p>
                <h2>Our products</h2>
            </div>

            <div className="landing-product-grid">

                {products.map((product) => (
                    <div
                        className="landing-product-card"
                        key={product.id}
                    >
                        <img
                            src={product.image}
                            alt={product.name}
                            className="landing-product-image"
                        />

                        <h3>{product.name}</h3>

                        <p>{product.description}</p>
                    </div>
                ))}

            </div>

        </section>
    );
};

export default LandingBody;