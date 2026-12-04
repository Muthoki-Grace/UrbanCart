//inline CSS


import '../css/Home.css';

function Home() {
    return (
        <div className="home-page">

            {/* Hero section */}
            <section className="hero-section">
                <div className="hero-content">
                    <span className="hero-tag">WELCOME TO URBANCART</span>

                    <h1>
                        Shop Smarter.
                        <span> Live Better.</span>
                    </h1>

                    <p>
                        Discover a world of amazing products at UrbanCart.
                        Enjoy convenient shopping, great choices and a
                        smooth shopping experience all in one place.
                    </p>

                    <button className="shop-button">
                        Shop Now
                    </button>
                </div>

                <div className="hero-decoration">
                    <img src="images/car1.png" alt="Featured UrbanCart product" />
                </div>
            </section>

            {/* Featured products */}
            <section className="featured-section">
                <div className="section-heading">
                    <span>OUR COLLECTION</span>
                    <h2>Explore Our Products</h2>
                    <p>Find something you'll love at UrbanCart.</p>
                </div>

                <div className="product-gallery">

                    <div className="product-card">
                        <img src="images/car1.png" alt="UrbanCart product one" />
                        <div className="product-card-content">
                            <h3>Discover More</h3>
                            <p>Explore products you'll love.</p>
                        </div>
                    </div>

                    <div className="product-card">
                        <img src="images/car2.png" alt="UrbanCart product two" />
                        <div className="product-card-content">
                            <h3>Shop Your Style</h3>
                            <p>Find products that suit you.</p>
                        </div>
                    </div>

                    <div className="product-card">
                        <img src="images/car3.png" alt="UrbanCart product three" />
                        <div className="product-card-content">
                            <h3>Quality Choices</h3>
                            <p>Enjoy convenient online shopping.</p>
                        </div>
                    </div>

                </div>
            </section>

        </div>
    );
}

export default Home;
