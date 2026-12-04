
import './Contact.css';

function Contact() {
    return (
        <div className="contact-page">

            <div className="contact-header">
                <h1>Contact UrbanCart</h1>
                <p>
                    We'd love to hear from you! Whether you have a question
                    about our products, orders or payments, our team is
                    ready to help. Your satisfaction is important to us.
                </p>
            </div>

            <div className="contact-info">
                <div className="info-card">
                    <h3>Get in Touch</h3>
                    <p>Have questions? We're here to help.</p>
                </div>

                <div className="info-card">
                    <h3>Customer Support</h3>
                    <p>We value your shopping experience.</p>
                </div>
            </div>

            <div className="table-container">
                <h2>Customer Payment Records</h2>

                <div className="table-responsive">
                    <table className="table contact-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone Number</th>
                                <th>Payment</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Samuel Tod</td>
                                <td>samuel@gmail.com</td>
                                <td>0785762534</td>
                                <td><span className="status pending">Pending</span></td>
                            </tr>

                            <tr>
                                <td>Samuel Mutua</td>
                                <td>samuel32@gmail.com</td>
                                <td>0785216879</td>
                                <td><span className="status done">Done</span></td>
                            </tr>

                            <tr>
                                <td>Mercy Mwende</td>
                                <td>mercy@gmail.com</td>
                                <td>0785762534</td>
                                <td><span className="status pending">Pending</span></td>
                            </tr>

                            <tr>
                                <td>George Kim</td>
                                <td>george@gmail.com</td>
                                <td>0785762534</td>
                                <td><span className="status pending">Pending</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
}

export default Contact;
