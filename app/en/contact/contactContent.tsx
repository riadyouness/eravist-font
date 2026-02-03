"use client";
import { useState } from 'react';

export default function ContactContent() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
    });
    const [success, setSuccess] = useState("");


    const handleChange = (e: any) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        const API_URL = process.env.NEXT_PUBLIC_API_URL;

        try {
            const response = await fetch(`${API_URL}/api/contacts`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            if (response.ok) {
                setFormData({ ...formData, [e.target.name]: '' });
                setSuccess("Thank you! We’ll reply within 24 hours.");
            }
        } catch (error) {
            console.error("Error sending form:", error);
        }
    };

    return (
        <>
            <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-heading">
                    <h1 className="title">Contact Us</h1>
                    <div className="desc">
                        <p className='parag'>
                            How can we help? Our native-speaking Customer Care team is available 24/7 to support you. We are delighted to help you with sizing and styling advice, or to answer any questions about your order.
                        </p>
                    </div>
                </div>

                <div className="form">
                    <div className="row">
                        <div className="col">
                            <div className="field">
                                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder=" " required />
                                <label>First name *</label>
                            </div>
                            <div className="field">
                                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder=" " required />
                                <label>Last name *</label>
                            </div>
                            <div className="field">
                                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder=" " required />
                                <label>Email address *</label>
                            </div>
                            <div className="field">
                                <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder=" " />
                                <label>Phone *</label>
                            </div>
                        </div>

                        <div className="col">
                            <div className="field">
                                <input type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder=" " required />
                                <label>Subject *</label>
                            </div>
                            <div className="field field-a">
                                <textarea name="message" value={formData.message} onChange={handleChange} placeholder=" " required></textarea>
                                <label>Message *</label>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="required">
                    <span>
                        * required fields
                    </span>
                </div>
                <div className="submit">
                    <button type="submit" className="button">Contact Support</button>
                </div>
                {success && <p className="success-msg">{success}</p>}

            </form>
        </>
    );
}