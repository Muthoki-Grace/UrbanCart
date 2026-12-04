
import "../css/Upload.css";

function Upload() {

    const handleSubmit = async (e) => {

        e.preventDefault();

        alert("Upload button is working!");

        const formData = new FormData(e.target);

        const response = await fetch('http://127.0.0.1:8000/upload/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(Object.fromEntries(formData))
        });

        const result = await response.json();

        alert(result.message);
        e.target.reset();

    };

    return (
        <div className="upload-page">

            <div className="upload-container">

                <div className="upload-heading">
                    <span className="upload-tag">URBANCART MANAGEMENT</span>
                    <h1>Upload a Product</h1>
                    <p>
                        Add a new product to your UrbanCart collection.
                        Fill in the details below to get started.
                    </p>
                </div>

                <div className="upload-card">

                    <div className="upload-card-header">
                        <div className="upload-icon">📦</div>
                        <div>
                            <h2>Product Information</h2>
                            <p>Enter your product details</p>
                        </div>
                    </div>

                    <form action="" onSubmit={handleSubmit}>

                        <div className="mb-3">
                            <label htmlFor="name" className="form-label">
                                Product Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                className="form-control"
                                id="name"
                                placeholder="e.g Soap"
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="quantity" className="form-label">
                                Product Quantity
                            </label>

                            <input
                                type="number"
                                name="quantity"
                                className="form-control"
                                id="quantity"
                                placeholder="e.g 5"
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="price" className="form-label">
                                Price (KSh)
                            </label>

                            <input
                                type="number"
                                name="price"
                                className="form-control"
                                id="price"
                                placeholder="e.g 500"
                                required
                            />
                        </div>

                        <div className="mb-4">
                            <label htmlFor="description" className="form-label">
                                Product Description
                            </label>

                            <textarea
                                name="description"
                                id="description"
                                className="form-control"
                                rows="4"
                                placeholder="Describe your product..."
                            ></textarea>
                        </div>

                        <button type="submit" className="upload-button">
                            Upload Product
                        </button>

                    </form>

                </div>

                <p className="upload-note">
                    Make sure all product information is accurate before uploading.
                </p>

            </div>

        </div>
    );
}

export default Upload;
