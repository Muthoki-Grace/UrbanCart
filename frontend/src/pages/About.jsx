

function About() {
    const containerStyles = {
        fontFamily: "Arial, sans-serif",
        color: "#263445",
        backgroundColor: "#f3f7fc",
        padding: "50px 7%",
        minHeight: "100vh"
    };

    const headingStyles = {
        color: "#123b69",
        fontSize: "36px",
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: "15px"
    };

    const paragraphStyles = {
        fontSize: "16px",
        lineHeight: "1.9",
        color: "#536477",
        maxWidth: "900px",
        margin: "0 auto 40px",
        textAlign: "center"
    };

    const imageContainerStyles = {
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: "25px"
    };

    const imageStyles = {
        width: "300px",
        height: "230px",
        objectFit: "cover",
        borderRadius: "15px",
        boxShadow: "0 8px 20px rgba(20, 55, 90, 0.15)",
        transition: "transform 0.3s ease"
    };

    return (
        <div style={containerStyles}>

            <h1 style={headingStyles}>About UrbanCart</h1>

            <p style={paragraphStyles}>
                Welcome to UrbanCart, your convenient online shopping
                destination. We aim to make shopping simple, enjoyable
                and accessible by bringing a variety of products closer
                to you. Whether you are looking for everyday essentials
                or something special, UrbanCart makes it easier to
                discover products and shop from the comfort of your home.
                Our goal is to provide a smooth shopping experience
                built around convenience, quality and customer satisfaction.
            </p>

            <h2 style={{
                textAlign: "center",
                color: "#123b69",
                marginBottom: "30px"
            }}>
                Explore UrbanCart
            </h2>

            <div style={imageContainerStyles}>
                <img
                    src="images/car1.png"
                    alt="UrbanCart product"
                    style={imageStyles}
                />

                <img
                    src="images/car2.png"
                    alt="UrbanCart shopping"
                    style={imageStyles}
                />

                <img
                    src="images/car3.png"
                    alt="UrbanCart collection"
                    style={imageStyles}
                />
            </div>

        </div>
    );
}

export default About;
