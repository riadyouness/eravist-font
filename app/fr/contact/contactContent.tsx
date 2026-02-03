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
    
    // Initialisé à vide pour n'afficher le message qu'après l'envoi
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
                // Réinitialisation du formulaire après succès
                setFormData({
                    firstName: "",
                    lastName: "",
                    email: "",
                    phone: "",
                    subject: "",
                    message: ""
                });
                setSuccess("Merci ! Nous vous répondrons dans les 24 heures.");
            }
        } catch (error) {
            console.error("Erreur lors de l'envoi du formulaire :", error);
        }
    };

    return (
        <>
            <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-heading">
                    <h1 className="title">Contactez-nous</h1>
                    <div className="desc">
                        <p className='parag'>
                            Comment pouvons-nous vous aider ? Notre équipe de service client est disponible 24h/24 et 7j/7 pour vous accompagner. Nous sommes ravis de vous conseiller sur les tailles, le style ou de répondre à toute question concernant votre commande.
                        </p>
                    </div>
                </div>

                <div className="form">
                    <div className="row">
                        <div className="col">
                            <div className="field">
                                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder=" " required />
                                <label>Prénom *</label>
                            </div>
                            <div className="field">
                                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder=" " required />
                                <label>Nom *</label>
                            </div>
                            <div className="field">
                                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder=" " required />
                                <label>Adresse e-mail *</label>
                            </div>
                            <div className="field">
                                <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder=" " />
                                <label>Téléphone *</label>
                            </div>
                        </div>

                        <div className="col">
                            <div className="field">
                                <input type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder=" " required />
                                <label>Sujet *</label>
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
                        * champs obligatoires
                    </span>
                </div>
                
                <div className="submit">
                    <button type="submit" className="button">Contacter le support</button>
                </div>

                {success && <p className="success-msg" style={{ color: '#28a745', marginTop: '10px' }}>{success}</p>}

            </form>
        </>
    );
}