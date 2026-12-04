
import "../css/Services.css";

function Services() {
    return (
        <div className="services-page">

            <div className="services-header">
                <span className="services-tag">WHAT WE OFFER</span>
                <h1>Services Offered at UrbanCart</h1>
                <p>
                    At UrbanCart, we make online shopping simple,
                    convenient and enjoyable. Explore our services
                    designed to give you a better shopping experience.
                </p>
            </div>

            <div className="services-container">

                <div className="service-card">
                    <div className="service-icon">🚚</div>
                    <h3>Fast Delivery</h3>
                    <p>
                        Get your orders delivered conveniently and
                        on time. We make sure your shopping reaches
                        your doorstep without unnecessary delays.
                    </p>
                </div>

                <div className="service-card">
                    <div className="service-icon">🎧</div>
                    <h3>24/7 Customer Support</h3>
                    <p>
                        Our customer support service is here to help
                        with your questions, concerns and shopping
                        experience whenever you need assistance.
                    </p>
                </div>

                <div className="service-card">
                    <div className="service-icon">⭐</div>
                    <h3>VIP Treatment</h3>
                    <p>
                        Enjoy a special shopping experience with
                        personalized attention, customer care and
                        services that make you feel valued.
                    </p>
                </div>

            </div>

            <div className="services-bottom">
                <h2>Shopping Made Better</h2>
                <p>
                    Your satisfaction is our priority. Shop with
                    confidence and enjoy the UrbanCart experience.
                </p>
            </div>

        </div>
    );
}

export default Services;
