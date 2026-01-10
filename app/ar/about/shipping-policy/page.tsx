import './../about.css'

import HeaderSlim from '@/app/components/arabic/Header/HeaderSlim'
import Footer from '@/app/components/arabic/Footer/Footer'
import WhatsAppButton from '@/app/components/arabic/Footer/WhatsAppButton';

export default async function ShippingPolicyPage() {
    const NEXT_PUBLIC_EMAIL = process.env.NEXT_PUBLIC_EMAIL;
    const NEXT_PUBLIC_EMAIL_2 = process.env.NEXT_PUBLIC_EMAIL_2;
    const NEXT_PUBLIC_EMAIL_3 = process.env.NEXT_PUBLIC_EMAIL_3;
    const NEXT_PUBLIC_PHONE = process.env.NEXT_PUBLIC_PHONE;
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
    const url = BASE_URL + "/ar/about/shipping-policy"
    
    const shippingPolicySchema = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "سياسة الشحن في إيرافست: مواعيد التوصيل وتتبع الطلبات",
        "description": "اقرأ سياسة الشحن الرسمية لشركة إيرافست التي تغطي أوقات المعالجة، تقديرات التوصيل العادي والسريع، التكاليف، ومعلومات الجمارك الدولية.",
        "url": url,
        "mainEntity": {
            "@type": "ShippingPolicy",
            "shippingRate": {
                "@type": "MonetaryAmount",
                "currency": "MAD",
                "value": "يتم احتسابه عند الدفع"
            },
            "handlingTime": {
                "@type": "QuantitativeValue",
                "minValue": 1,
                "maxValue": 3,
                "unitCode": "DAY",
                "unitText": "أيام عمل"
            },
            "transitTime": {
                "@type": "QuantitativeValue",
                "minValue": 1,
                "maxValue": 5,
                "unitCode": "DAY",
                "unitText": "أيام عمل (داخل المغرب)"
            },
            "shippingDestination": {
                "@type": "DefinedRegion",
                "addressCountry": "MA", 
            },
            "shippingType": "http://schema.org/Delivery"
        }
    };

    return (
        <div dir="rtl">
            <title>سياسة الشحن إيرافست | مواعيد التوصيل، التتبع والتكاليف</title>
            <meta
                name="description"
                content="تعرف على تفاصيل سياسة الشحن في إيرافست: معالجة الطلبات (1-3 أيام)، مواعيد التوصيل داخل المغرب ودولياً، تتبع الشحنات، والرسوم الجمركية."
            />
            <link rel="canonical" href={url} />
            
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(shippingPolicySchema) }}
            />
            
            <HeaderSlim />

            <section className="abt-section shipping-policy">
                <div className="container">
                    
                    {/* المقدمة */}
                    <div className="service">
                        <h1 className="privacy-title">سياسة الشحن والتوصيل في إيرافست</h1>
                        <p className="para">
                            في <strong>إيرافست (Eravist)</strong>، ندرك أن وصول حقيبتك الجديدة بسرعة وأمان هو جزء لا يتجزأ من تجربة التسوق الفاخرة. نحن ملتزمون بتقديم خدمات توصيل فعالة وموثوقة لجميع عملائنا في المملكة المغربية وحول العالم. توضح هذه السياسة كافة التفاصيل المتعلقة بمعالجة الطلبات، خيارات الشحن، والتكاليف المتوقعة لضمان الشفافية الكاملة.
                        </p>
                    </div>

                    {/* وقت المعالجة */}
                    <div className="service">
                        <h2 className="privacy-subtitle">1. وقت معالجة الطلبات</h2>
                        <p className="para">
                            بمجرد تأكيد طلبك، يبدأ فريقنا العمل فوراً على تجهيزه. يتم معالجة جميع الطلبات خلال <strong>1 إلى 3 أيام عمل</strong> (باستثناء عطلات نهاية الأسبوع والأعياد الرسمية). 
                        </p>
                        <p className="para">
                            خلال مواسم الذروة أو فترات العروض الكبرى، قد تستغرق المعالجة وقتاً أطول قليلاً نظراً لضغط الطلبات. ستتلقى رسالة تأكيد عبر البريد الإلكتروني أو الرسائل النصية بمجرد معالجة طلبك وجاهزيته للشحن.
                        </p>
                    </div>

                    {/* خيارات الشحن */}
                    <div className="service">
                        <h2 className="privacy-subtitle">2. طرق الشحن ومواعيد التوصيل التقديرية</h2>
                        <p className="para">
                            نحن نتعامل مع كبرى شركات اللوجستيك لضمان أفضل خدمة. تبدأ مواعيد التوصيل التقديرية <strong>بعد</strong> انتهاء فترة المعالجة:
                        </p>
                        <ul className="ul">
                            <li><strong>التوصيل داخل المغرب (المدن الكبرى):</strong> يستغرق عادة من <strong>24 إلى 48 ساعة</strong> عمل.</li>
                            <li><strong>التوصيل للمناطق البعيدة في المغرب:</strong> يستغرق من <strong>3 إلى 5 أيام عمل</strong>.</li>
                            <li><strong>الشحن الدولي (أوروبا وأمريكا):</strong> يختلف حسب الدولة، وعادة ما يستغرق <strong>7 إلى 15 يوم عمل</strong> حسب الإجراءات الجمركية المحلية.</li>
                        </ul>
                        <p className="para">
                            يرجى ملاحظة أن هذه المواعيد تقديرية وليست مضمونة بنسبة 100%، حيث قد تطرأ تأخيرات خارجة عن إرادتنا بسبب الأحوال الجوية أو إجراءات شركات الشحن.
                        </p>
                    </div>

                    {/* التكاليف */}
                    <div className="service">
                        <h2 className="privacy-subtitle">3. حساب تكاليف الشحن</h2>
                        <p className="para">
                            تعتمد تكلفة الشحن على وزن الطرد، حجمه، ووجهة التوصيل النهائية. يتم احتساب هذه التكلفة بدقة وتظهر لك في صفحة "إتمام الدفع" قبل تأكيد الطلب. 
                        </p>
                        <p className="para">
                            نحن نقدم أحياناً <strong>عروض الشحن المجاني</strong> على طلبات معينة أو عند تجاوز قيمة مشترياتك مبلغاً محدداً، ويتم تطبيق هذا الخصم تلقائياً عند الدفع.
                        </p>
                    </div>

                    {/* تتبع الشحنات */}
                    <div className="service">
                        <h2 className="privacy-subtitle">4. تتبع الطلب والإشعارات</h2>
                        <p className="para">
                            الشفافية هي شعارنا. فور تسليم طلبك لشركة الشحن، سنقوم بتزويدك بـ <strong>رقم تتبع الشحنة</strong> عبر البريد الإلكتروني. يمكنك استخدام هذا الرقم عبر موقع شركة الشحن لمتابعة تحركات طردك لحظة بلحظة. يرجى الانتظار لمدة 24 ساعة حتى تظهر معلومات التتبع في نظام شركة الشحن.
                        </p>
                    </div>

                    {/* عنوان الشحن */}
                    <div className="service">
                        <h2 className="privacy-subtitle">5. دقة عنوان الشحن ومسؤولية العميل</h2>
                        <p className="para">
                            يتحمل العميل مسؤولية تقديم عنوان شحن <strong>صحيح وكامل</strong> (المدينة، الحي، رقم المنزل، ورقم الهاتف). إيرافست ليست مسؤولة عن ضياع الطرود أو تأخر التوصيل الناتج عن معلومات خاطئة. إذا لاحظت خطأ في عنوانك، يرجى مراسلتنا فوراً قبل خروج الطلب من مستودعاتنا.
                        </p>
                    </div>

                    {/* الشحن الدولي والجمارك */}
                    <div className="service">
                        <h2 className="privacy-subtitle">6. الطلبات الدولية: الجمارك والرسوم</h2>
                        <p className="para">
                            بالنسبة للطلبات خارج المغرب، قد تخضع الشحنة لرسوم جمركية أو ضرائب استيراد تحددها سلطات بلدك. هذه الرسوم هي <strong>مسؤولية العميل بالكامل</strong> ولا تدخل ضمن تكلفة الشحن المدفوعة على موقعنا. ننصحك بالتواصل مع مكتب الجمارك المحلي لمعرفة الرسوم المتوقعة.
                        </p>
                    </div>

                    {/* الطرود المتضررة */}
                    <div className="service">
                        <h2 className="privacy-subtitle">7. التعامل مع الشحنات المتضررة أو المفقودة</h2>
                        <p className="para">
                            في حال وصول الطرد متضرراً، يرجى تصوير العبوة قبل فتحها والتواصل معنا فوراً. نحن نتحمل المسؤولية كاملة ونعمل مع شركة الشحن لتعويضك بمنتج جديد أو استرداد المبلغ. في حال تأخر الطرد عن الموعد المحدد بشكل مبالغ فيه، سنقوم بفتح تحقيق مع الناقل لحل المشكلة في أسرع وقت.
                        </p>
                    </div>

                    {/* التواصل */}
                    <div className="service">
                        <h2 className="privacy-subtitle">8. دعم خدمات الشحن</h2>
                        <p className="para">فريقنا متاح دائماً للإجابة على تساؤلاتكم بخصوص الشحن عبر:</p>
                        <p className="para"><strong>البريد الإلكتروني:</strong> {NEXT_PUBLIC_EMAIL}</p>
                        <p className="para"><strong>الاستفسارات التجارية:</strong> {NEXT_PUBLIC_EMAIL_2}</p>
                        <p className="para"><strong>رقم الهاتف/واتساب:</strong> {NEXT_PUBLIC_PHONE}</p>
                    </div>

                </div>
            </section>
            
            <WhatsAppButton />
            <Footer />
        </div>
    );
}