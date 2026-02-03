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
    
    // جعل الرسالة فارغة افتراضياً لتظهر فقط عند النجاح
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
                // إعادة تعيين الحقول بعد النجاح
                setFormData({
                    firstName: "",
                    lastName: "",
                    email: "",
                    phone: "",
                    subject: "",
                    message: ""
                });
                setSuccess("شكراً لك! سنرد عليك في غضون 24 ساعة.");
            }
        } catch (error) {
            console.error("خطأ في إرسال النموذج:", error);
        }
    };

    return (
        <>
            {/* استخدام dir="rtl" لضمان التنسيق العربي الصحيح */}
            <form className="contact-form" onSubmit={handleSubmit} dir="rtl">
                <div className="contact-heading">
                    <h1 className="title">اتصل بنا</h1>
                    <div className="desc">
                        <p className='parag'>
                            كيف يمكننا مساعدتك؟ فريق خدمة العملاء لدينا متاح على مدار الساعة طوال أيام الأسبوع لدعمك. يسعدنا مساعدتك في نصائح المقاسات والتنسيق، أو الإجابة على أي أسئلة تتعلق بطلبك.
                        </p>
                    </div>
                </div>

                <div className="form">
                    <div className="row">
                        <div className="col">
                            <div className="field">
                                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder=" " required />
                                <label>الاسم الأول *</label>
                            </div>
                            <div className="field">
                                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder=" " required />
                                <label>الاسم العائلي *</label>
                            </div>
                            <div className="field">
                                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder=" " required />
                                <label>البريد الإلكتروني *</label>
                            </div>
                            <div className="field">
                                <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder=" " />
                                <label>رقم الهاتف *</label>
                            </div>
                        </div>

                        <div className="col">
                            <div className="field">
                                <input type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder=" " required />
                                <label>الموضوع *</label>
                            </div>
                            <div className="field field-a">
                                <textarea name="message" value={formData.message} onChange={handleChange} placeholder=" " required></textarea>
                                <label>الرسالة *</label>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="required">
                    <span>
                        * الحقول المطلوبة
                    </span>
                </div>
                
                <div className="submit">
                    <button type="submit" className="button">الاتصال بالدعم</button>
                </div>

                {success && <p className="success-msg" style={{ color: '#28a745', marginTop: '10px' }}>{success}</p>}

            </form>
        </>
    );
}