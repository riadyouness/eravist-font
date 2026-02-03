import './founder.css'
import HeaderSlim from '@/app/components/english/Header/HeaderSlim'
import Footer from '@/app/components/english/Footer/Footer'

export default async function FounderPage() {
    const NEXT_PUBLIC_EMAIL = process.env.NEXT_PUBLIC_EMAIL;
    const NEXT_PUBLIC_PHONE = process.env.NEXT_PUBLIC_PHONE;
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

    return (
        <div dir="ltr">
            <title>Meet The Founder Of Eravist </title>
            <meta
                name="description"
                content=""
            />


            <HeaderSlim />

            <section className="founder">
                <div className="container">
                    <div className="grid">

                        <div className="contact-info contact-info-1">

                            <div className="content-info">

                                <div className="contact-heading">
                                    <h3 className="subtitle">Eravist Teamy.</h3>
                                    <div className="desc">
                                        <p className='para'>
                                            "Inspired by the Moroccan spirit, Eravist operates as a top-tier brand with a refined focus on luxe quality and traditional artistry.
                                            Our commitment to craftsmanship ensures every piece represents the pinnacle of premium gear and local heritage."
                                        </p>
                                    </div>
                                </div>


                                <div className="data">
                                    <h3 className="subtitle">Our Office</h3>
                                    <div className="field">
                                        <strong>Email:</strong>
                                        <span>{NEXT_PUBLIC_EMAIL}</span>
                                    </div>
                                    <div className="field">
                                        <strong>Phone:</strong>
                                        <span>{NEXT_PUBLIC_PHONE}</span>
                                    </div>
                                    <div className="field">
                                        <strong>Hours:</strong> <span>Monday - Friday: 9:00 AM - 6:00 PM</span>
                                    </div>
                                </div>

                            </div>

                        </div>



                        <div className="contact-info contact-info-2">
                            <div className="content-info">

                                <div className="contact-heading">
                                    <h1 className="subtitle">Meet Our Co-founder & CEO</h1>

                                    <div className="images">

                                        <div className="image">
                                            <img className='img' src="ceo.jpg" alt="" />
                                        </div>

                                        <span className='between'><i className="icon-dark-plus"></i></span>

                                        <div className="image">
                                            <img src="logo.svg" alt="" />
                                        </div>

                                    </div>
                                    <div className="more-info">
                                    <h3 className="title">Youness Riad</h3>

                                    <div className="desc desc-sm">
                                        <p className='parag'>
                                            Based in Casablanca, Morocco, Youness has been the visionary architect and
                                            Executive Director of the Eravist brand since 2019.
                                        </p>

                                        <p className='parag'>
                                            Under his strategic leadership, the brand has ascended to a top-tier status, redefining luxe
                                            craftsmanship by seamlessly blending authentic Moroccan heritage with
                                            uncompromising global excellence.
                                        </p>
                                    </div>
                                    </div>

                                </div>

                                <div className="data">
                                    <h3 className="subtitle">Direct Correspondence</h3>
                                    <div className="field">
                                        <strong>Email:</strong>
                                        <span style={{ letterSpacing: '0.5px' }}>ceo@eravist.com</span>
                                    </div>
                                </div>

                            </div>

                        </div>



                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}