import './about.css'

import HeaderSlim from '@/app/components/arabic/Header/HeaderSlim'
import Footer from '@/app/components/arabic/Footer/Footer'
import WhatsAppButton from '@/app/components/arabic/Footer/WhatsAppButton';

export default async function AboutPage() {
    const NEXT_PUBLIC_EMAIL = process.env.NEXT_PUBLIC_EMAIL;
    const NEXT_PUBLIC_PHONE = process.env.NEXT_PUBLIC_PHONE;
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
    const url = BASE_URL + "/ar/about"
    const url_en = BASE_URL + "/en/about"
    const url_fr = BASE_URL + "/fr/about"

    const aboutPageSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage",
                "name": "حول إيرافست: تاريخنا، مهمتنا، والتزامنا بالتميز",
                "description": "تعرف على رحلة إيرافست في ابتكار حقائب ظهر فاخرة في المغرب. استكشف مهمتنا وتاريخنا وتفانينا في تقديم جودة عالية.",
                "url": url,
                "about": {
                    "@type": "AboutPage",
                    "name": "من نحن"
                }
            },
            {
                "@type": "Organization",
                "name": "Eravist",
                "url": BASE_URL,
                "logo": BASE_URL + "/logo.svg",
                "contactPoint": {
                    "@type": "ContactPoint",
                    "telephone": NEXT_PUBLIC_PHONE,
                    "contactType": "Customer Service",
                    "email": NEXT_PUBLIC_EMAIL
                }
            }
        ]
    };

    return (
        <div dir="rtl"> {/* ضمان اتجاه النص من اليمين لليسار */}
            <title>إيرافست: تاريخنا، مهمتنا، والبراعة المغربية الفاخرة</title>
            <meta
                name="description"
                content="استكشف قصة إيرافست. من بدايتنا في المغرب إلى أن نصبح رواداً في الحقائب الفاخرة، اكتشف شغفنا بالجودة والابتكار."
            />
            <link rel="canonical" href={url} />
            <link rel="alternate" href={url_en} hrefLang="en" />
            <link rel="alternate" href={url_fr} hrefLang="fr" />
            <link rel="alternate" href={url} hrefLang="ar" />
            <link rel="alternate" href={url} hrefLang="x-default" />

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
            />

            <HeaderSlim />

            <section className="abt-section">
                <div className="container">

                    {/* القسم الأول: المقدمة */}
                    <div className="service service-f">
                        <h1 className="privacy-title">حول إيرافست: قصتنا، مهمتنا، والتزامنا بالجودة</h1>
                        <p className="para">
                            مرحباً بكم في عالم <strong>إيرافست (Eravist)</strong>، حيث تحكي كل غرزة قصة طموح، وكل تصميم هو شهادة على سعينا نحو الكمال. في عصر يتسارع فيه إيقاع الحياة، نؤمن بأن معداتك لا يجب أن تواكبك فحسب، بل يجب أن تعزز رحلتك. إيرافست ليست مجرد علامة تجارية؛ إنها خيار نمط حياة للرواد العصريين والمهنيين والمسافرين الذين يرفضون المساومة على <strong>الأناقة، الوظيفة، أو المتانة</strong>.
                        </p>
                        <p className="para">
                            تتجذر فلسفتنا في فكرة أن حقيبة الظهر ليست مجرد حاوية لأغراضك، بل هي مكتب متنقل، ورفيق سفر، وانعكاس لهويتك. هذا الإيمان يدفعنا لابتكار <strong>حقائب ظهر فاخرة</strong> وإكسسوارات متطورة تساعدك على التنقل في تعقيدات الحياة الحديثة بكل سهولة وأناقة.
                        </p>
                    </div>

                    {/* القسم الثاني: التاريخ والتراث */}
                    <div className="service" id="history">
                        <h2 className="privacy-subtitle">1. تاريخنا وتراثنا: رحلة ذات هدف</h2>

                        <p className="para">
                            بدأت رحلة إيرافست بملاحظة بسيطة وعميقة في قلب الأسواق النابضة في <strong>المغرب</strong>: كانت المعدات المتاحة للمستكشفين المحليين عند مفترق طرق. فإما حقائب تقليدية بلمسات تراثية تفتقر للتقنيات الحديثة، أو ماركات عالمية وظيفية لكنها منفصلة عن الطبيعة القاسية والمتنوعة لشمال أفريقيا. ولدت إيرافست في هذه الفجوة — علامة تجارية مصممة لتجمع بين <strong>الأداء العالي والجماليات الخالدة للحرفية المغربية</strong>.
                        </p>

                        <p className="para">
                            في سنواتنا الأولى، اخترنا الطريق الصعب. بدلاً من الاستعانة بمصادر خارجية، قضينا ساعات طويلة في ورش العمل المغربية، بالتعاون مع أمهر الحرفيين المحليين. اختبرنا المواد الخام الموجودة في أسواقنا المحلية — من الأقمشة المتينة والجلود المعالجة — لدمجها مع هياكل مريحة وعصرية. لم نرد فقط صنع حقيبة أخرى؛ أردنا حل المشكلات المحددة التي تواجه <strong>المتنقل المغربي المعاصر والمغامر في جبال الأطلس</strong>.
                        </p>

                        <p className="para">
                            ومع مرور الوقت، بدأت "بصمة إيرافست" في الظهور. كانت هذه هي الحقبة التي أتقنا فيها "البناء الهجين": فن الجمع بين أفضل المواد التي يقدمها السوق المغربي مع <strong>الأقمشة العسكرية والمعدات التقنية العالمية</strong>. أدركنا أن الحقيبة النخبوية يجب أن تصمد أمام رطوبة طنجة، غبار الجنوب، وصخب الدار البيضاء. هذا الهوس بالجودة جعل حقيبة إيرافست رفيقاً للعمر.
                        </p>

                        <p className="para">
                            تميزت سنواتنا الوسطى بالتوسع الاستراتيجي في <strong>سوق التنزه العالمي</strong>. أصبحت إيرافست وجهة منسقة للتميز في الهواء الطلق، حيث بدأنا في استيراد والشراكة مع <strong>أفضل العلامات التجارية العالمية للمشي لمسافات طويلة</strong>، لنجلب أحدث التقنيات العالمية إلى عتبة البيت المغربي. هذا الحوار العالمي جعل إنتاجنا المحلي أكثر تنوعاً وشمولاً وتطوراً.
                        </p>

                        <p className="para">
                            كانت اللحظة الفارقة في تراثنا هي <strong>"ثورة الجودة" في عام 2018</strong>، حيث استثمرنا في آلات اختبار الإجهاد داخلياً، لنثبت أن علامة تجارية ولدت في المغرب يمكنها امتلاك الروح التقنية لشركة هندسية عالمية. باستخدامنا للمواد المحلية، نحن ندعم الاقتصاد الوطني ونثبت أن "الفخامة" و"الإنتاج المحلي" متلازمان.
                        </p>

                        <p className="para">
                            اليوم، تقف إيرافست عند نقطة التقاء <strong>التقاليد والتكنولوجيا</strong>. كل منتج في مجموعتنا — سواء كان مصنوعاً في ورشنا المحلية أو من أرقى الماركات العالمية — هو <strong>مبني ليدوم، مصمم ليدهش، ومصنوع ليمكّن</strong> الجيل القادم من المستكشفين. نحن فخورون بجذورنا المغربية ومتحمسون لنكون جزءاً من مغامرتكم القادمة.
                        </p>
                    </div>

                    {/* القسم الثالث: المهمة */}
                    <div className="service">
                        <h2 className="privacy-subtitle">2. مهمة إيرافست الجوهرية</h2>
                        <p className="para">
                            مهمتنا واضحة: تقديم <strong>منتجات وظيفية، أنيقة، ومتينة</strong> تعزز حياتك اليومية. نحن نسعى لنكون الشريك الصامت في نجاحك، عبر توفير الأدوات التي تحتاجها لتنظيم عالمك لتركز على ما يهم حقاً.
                        </p>
                    </div>

                    {/* القسم الرابع: القيم الجوهرية */}
                    <div className="service">
                        <h2 className="privacy-subtitle">3. قيمنا الموجهة: ركائز التميز</h2>
                        <ul className="ul">
                            <li>
                                <strong>جودة لا تضاهى:</strong> لا نؤمن بالحلول الوسط. من سحابات YKK إلى أقمشة النايلون الباليستي، نختار <strong>مواد ممتازة</strong> تتحمل أقسى ظروف الاستخدام والسفر.
                            </li>
                            <li>
                                <strong>ابتكار يركز على العميل:</strong> نحن نستمع إليكم. تتطور تصاميمنا دائماً لتشمل ميزات مثل حماية RFID، جيوب الأمان المخفية، ومنافذ الشحن المتكاملة.
                            </li>
                            <li>
                                <strong>المسؤولية الأخلاقية:</strong> نؤمن بممارسة الأعمال بالطريقة الصحيحة، وضمان ممارسات عمالة عادلة في سلسلة التوريد الخاصة بنا ودعم الحرف اليدوية المغربية.
                            </li>
                        </ul>
                    </div>

                    {/* القسم الخامس: التواصل */}
                    <div className="service">
                        <h2 className="privacy-subtitle">4. تواصل مع فريقنا</h2>
                        <p className="para"><strong>الدعم عبر البريد الإلكتروني:</strong> {NEXT_PUBLIC_EMAIL} (متاح 24/7 لاستفساراتكم)</p>
                        <p className="para"><strong>الهاتف المباشر:</strong> {NEXT_PUBLIC_PHONE}</p>
                        <p className="para"><strong>المكتب الرئيسي:</strong> زوروا صفحة الاتصال للحصول على تفاصيل الموقع واستفسارات الجملة.</p>
                    </div>

                </div>
            </section>

            <WhatsAppButton />
            <Footer />
        </div>
    )
}