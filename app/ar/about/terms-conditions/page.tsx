import './../about.css';

import HeaderSlim from '@/app/components/arabic/Header/HeaderSlim'
import Footer from '@/app/components/arabic/Footer/Footer'
import WhatsAppButton from '@/app/components/arabic/Footer/WhatsAppButton';

export default async function TermsPage() {
    const NEXT_PUBLIC_EMAIL = process.env.NEXT_PUBLIC_EMAIL;
    const NEXT_PUBLIC_PHONE = process.env.NEXT_PUBLIC_PHONE;
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
    const url = BASE_URL + "/ar/about/terms-conditions"
    const url_en = BASE_URL + "/en/about/terms-conditions"
    const url_fr = BASE_URL + "/fr/about/terms-conditions"

    const termsSchema = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "الشروط والأحكام الرسمية لإيرافست واتفاقية استخدام الموقع",
        "description": "الشروط والأحكام القانونية التي تحكم استخدام موقع إيرافست، تسجيل الحسابات، سياسات الشراء، وحقوق الملكية الفكرية.",
        "url": url,
        "about": {
            "@type": "AboutPage",
            "name": "الشروط والأحكام"
        }
    };

    return (
        <div dir="rtl"> {/* تفعيل اتجاه اليمين لليسار */}
            <title>الشروط والأحكام الرسمية | اتفاقية استخدام موقع إيرافست والشراء</title>
            <meta
                name="description"
                content="اقرأ الشروط والأحكام الرسمية لإيرافست. تعرف على قواعد استخدام الموقع، سياسات الشراء، الدفع الآمن، حقوق الملكية الفكرية، ومسؤوليات المستخدم."
            />
            <link rel="canonical" href={url} />
            <link rel="alternate" href={url_en} hrefLang="en" />
            <link rel="alternate" href={url_fr} hrefLang="fr" />
            <link rel="alternate" href={url} hrefLang="ar" />

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(termsSchema) }}
            />

            <HeaderSlim />
            
            <section className="abt-section">
                <div className="container">
                    <div className="service">
                        <h1 className="privacy-title">الشروط والأحكام الرسمية واتفاقية المستخدم لإيرافست</h1>
                        <p className="para">
                            مرحباً بكم في إيرافست! بوصولكم إلى موقعنا واستخدامه {BASE_URL}، فإنكم توافقون على الالتزام بـ **الشروط والأحكام** التالية. يرجى قراءتها بعناية قبل استخدام خدماتنا. إذا كنت لا توافق على هذه الشروط، يجب عليك التوقف عن استخدام الموقع أو القيام بأي عمليات شراء.
                        </p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">1. الشروط العامة وقبول الاتفاقية</h2>
                        <p className="para">
                            تتخصص إيرافست في بيع حقائب الظهر الفاخرة، الإكسسوارات، وحقائب الجيب. تحكم هذه **الشروط والأحكام** استخدامك لموقعنا ومنتجاتنا وخدماتنا. كما تنطبق على جميع المستخدمين، بما في ذلك الزوار والعملاء والأعضاء المسجلين.
                        </p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">2. تسجيل حساب المستخدم وأمانه</h2>
                        <p className="para">
                            للوصول إلى ميزات معينة، قد تحتاج إلى إنشاء حساب. أنت مسؤول عن تقديم معلومات دقيقة ومحدثة وعن الحفاظ على سرية بيانات تسجيل الدخول الخاصة بك. توافق على إخطارنا فوراً إذا اشتبهت في أي **استخدام غير مصرح به** لحسابك.
                        </p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">3. طلبات المنتجات، التسعير، والدفع الآمن</h2>
                        <p className="para">
                            بتقديم طلب عبر موقعنا، فإنك توافق على تقديم معلومات دفع صحيحة وتفويضنا بتحصيل مبلغ الطلب. الأسعار وتوفر المنتجات عرضة للتغيير دون إشعار مسبق. نحتفظ بالحق في رفض أو إلغاء الطلبات وفقاً لتقديرنا الخاص.
                        </p>
                        <p className="para">
                            يتم معالجة جميع المدفوعات **بشكل آمن** من خلال مزودي خدمات موثوقين، ونحن لا نقوم بتخزين بيانات الدفع الحساسة على خوادمنا.
                        </p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">4. الشحن، التوصيل، ومخاطر الفقدان</h2>
                        <p className="para">
                            نحن نسعى جاهدين لشحن الطلبات على الفور، ولكن قد تختلف مواعيد التوصيل بناءً على الموقع وطريقة الشحن وتوفر المنتج. تواريخ التوصيل المقدرة مقدمة لراحتكم وليست مضمونة. نحن لسنا مسؤولين عن التأخيرات الناتجة عن شركات الشحن أو الإجراءات الجمركية. تنتقل **مخاطر الفقدان** إليك بمجرد تسليم الطرد إلى شركة الشحن.
                        </p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">5. ملخص سياسة الإرجاع، الاسترداد، والاستبدال</h2>
                        <p className="para">
                            نحن نقدم **سياسة إرجاع سهلة لمدة 30 يوماً**. يمكنك إرجاع المنتجات في حالتها الأصلية غير المستخدمة لاسترداد الأموال أو الاستبدال. سيتم معالجة المبالغ المستردة إلى طريقة الدفع الأصلية في غضون 5-7 أيام عمل من استلام المنتج المرتجع.
                        </p>
                        <ul className="ul">
                            <li>يجب أن تكون المنتجات غير مستخدمة وفي تغليفها الأصلي.</li>
                            <li>يجب تقديم طلبات الإرجاع عبر فريق دعم العملاء لدينا.</li>
                            <li>قد يتم تطبيق رسوم شحن ما لم يكن المنتج معيباً أو غير صحيح.</li>
                        </ul>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">6. سلوك المستخدم المحظور</h2>
                        <p className="para">باستخدامك لموقعنا، فإنك توافق على عدم:</p>
                        <ul className="ul">
                            <li>استخدام الموقع لأي **أغراض غير قانونية** أو انتهاك هذه الشروط.</li>
                            <li>محاولة الوصول غير المصرح به إلى حسابات أو أنظمة أو شبكات أخرى.</li>
                            <li>رفع أو نقل محتوى ضار، فيروسات، أو برامج خبيثة.</li>
                            <li>المشاركة في سلوك مزعج، مسيء، أو مهين.</li>
                        </ul>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">7. حقوق الملكية الفكرية والملكية</h2>
                        <p className="para">
                            جميع المحتويات الموجودة على {BASE_URL}، بما في ذلك الصور والشعارات والنصوص والتصاميم، مملوكة لإيرافست أو مرخصيها. لا يجوز لك نسخ أو إعادة إنتاج أو توزيع أو استخدام أي محتوى دون إذن كتابي مسبق. جميع **العلامات التجارية** وشعارات الخدمة هي ملك لأصحابها المعنيين.
                        </p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">8. إخلاء المسؤولية وتحديد المسؤولية</h2>
                        <p className="para">
                            إلى أقصى حد يسمح به القانون، لا تتحمل إيرافست المسؤولية عن أي أضرار مباشرة أو غير مباشرة أو عرضية ناتجة عن استخدامك للموقع أو المنتجات أو الخدمات. يتم تقديم الموقع على أساس **"كما هو"** و **"حسب المتوفر"**.
                        </p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">9. روابط الطرف الثالث والخدمات الخارجية</h2>
                        <p className="para">
                            قد يتضمن موقعنا روابط لخدمات طرف ثالث أو معالجي دفع أو شركات توصيل. نحن لا نتحكم في هذه الخدمات ولسنا مسؤولين عن محتواها أو ممارسات الخصوصية الخاصة بها.
                        </p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">10. القانون الواجب التطبيق وفض النزاعات</h2>
                        <p className="para">
                            تخضع هذه الشروط والأحكام لقوانين **المملكة المغربية**. سيتم حل أي نزاعات تنشأ عن هذه الشروط وفقاً للقوانين المحلية المعمول بها.
                        </p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">11. تعديلات وتحديثات السياسة</h2>
                        <p className="para">
                            نحتفظ بالحق في تحديث أو تعديل هذه الشروط والأحكام في أي وقت. سيتم دائماً نشر أحدث نسخة على موقعنا، واستمرارك في الاستخدام يعتبر قبولاً لأي تغييرات.
                        </p>
                    </div>

                    <div className="service">
                        <h2 className="privacy-subtitle">12. معلومات الاتصال للاستفسارات القانونية</h2>
                        <p className="para">لأي أسئلة أو مخاوف تتعلق بهذه الشروط والأحكام، يرجى التواصل معنا:</p>
                        <p className="para"><strong>البريد الإلكتروني:</strong> {NEXT_PUBLIC_EMAIL}</p>
                        <p className="para"><strong>الهاتف:</strong> {NEXT_PUBLIC_PHONE}</p>
                    </div>
                </div>
            </section>

            <WhatsAppButton />
            <Footer />
        </div>
    );
}