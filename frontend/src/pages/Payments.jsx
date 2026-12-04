
import { useState } from "react";
import "../css/Payment.css";

function Payment() {
    const [phone, setPhone] = useState("");
    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch(
                "http://127.0.0.1:8000/api/mpesa/pay/",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        phone: phone,
                        amount: Number(amount),
                    }),
                }
            );

            const data = await response.json();

            console.log("Django response:", data);

            if (!response.ok) {
                alert(data.error || data.detail || "Payment request failed.");
                return;
            }

            if (data.ResponseCode === "0") {
                alert("STK Push request accepted. Check your phone.");
            } else {
                alert(
                    data.error ||
                    data.ResponseDescription ||
                    "Payment request failed."
                );
            }
        } catch (error) {
            console.error("Payment error:", error);
            alert("Could not connect to Django. Check the Console.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="payment-page">

            <div className="payment-wrapper">

                <div className="payment-info">
                    <span className="payment-tag">SECURE CHECKOUT</span>

                    <h1>Complete Your Payment</h1>

                    <p>
                        Enjoy a simple and convenient checkout experience
                        with UrbanCart. Pay securely using M-Pesa directly
                        from your mobile phone.
                    </p>

                    <div className="payment-benefit">
                        <span className="benefit-icon">✓</span>
                        <span>Convenient mobile payments</span>
                    </div>

                    <div className="payment-benefit">
                        <span className="benefit-icon">✓</span>
                        <span>Quick STK Push requests</span>
                    </div>

                    <div className="payment-benefit">
                        <span className="benefit-icon">✓</span>
                        <span>Easy checkout experience</span>
                    </div>
                </div>

                <div className="payment-card">

                    <div className="payment-card-header">
                        <div className="mpesa-logo">M-PESA</div>
                        <h2>M-Pesa Payment</h2>
                        <p>Enter your details to continue</p>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="payment-form-group">
                            <label htmlFor="phone">
                                Phone Number
                            </label>

                            <input
                                type="tel"
                                id="phone"
                                className="form-control"
                                placeholder="254712345678"
                                value={phone}
                                onChange={(e) =>
                                    setPhone(e.target.value)
                                }
                                required
                            />

                            <small>
                                Enter your M-Pesa registered phone number.
                            </small>
                        </div>

                        <div className="payment-form-group">
                            <label htmlFor="amount">
                                Amount (KSh)
                            </label>

                            <input
                                type="number"
                                id="amount"
                                className="form-control"
                                placeholder="Enter amount"
                                min="1"
                                step="1"
                                value={amount}
                                onChange={(e) =>
                                    setAmount(e.target.value)
                                }
                                required
                            />
                        </div>

                        <div className="payment-security">
                            <span>🔒</span>
                            <p>
                                Your payment request is processed through
                                the UrbanCart M-Pesa integration.
                            </p>
                        </div>

                        <button
                            type="submit"
                            className="payment-submit"
                            disabled={loading}
                        >
                            {loading
                                ? "Processing..."
                                : "Pay Via M-Pesa"}
                        </button>

                    </form>

                    <div className="payment-footer">
                        UrbanCart | Secure Checkout
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Payment;
