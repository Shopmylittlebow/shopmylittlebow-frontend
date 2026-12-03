import React from 'react';
import '../Styles/Footer.css';

const Footer = () => {
    return (
        <footer className="landing-footer">

            <div className="footer-contact">

                <p>Location: Your location</p>

                <p>Contact: +91 XXXXXXXXXX</p>

                <p>
                    Email: 
                    <a href="mailto:xyz@gmail.com">
                        xyz@gmail.com
                    </a>
                </p>

            </div>

            <div className="footer-about">

                <h2>About the company</h2>

                <p>
                    ShopmyLittleBow is your destination for adorable
                    hair accessories, charming little bows and creative
                    stationery. We bring you carefully selected products
                    that add a touch of sweetness, style and joy to
                    your everyday life.
                </p>

            </div>

        </footer>
    );
};

export default Footer;