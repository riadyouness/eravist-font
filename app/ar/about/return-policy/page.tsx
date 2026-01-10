import './../about.css';

import HeaderSlim from '@/app/components/arabic/Header/HeaderSlim'
import Footer from '@/app/components/arabic/Footer/Footer'
import WhatsAppButton from '@/app/components/arabic/Footer/WhatsAppButton';

export default async function ReturnPolicyPage() {
    const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://www.eravist.com";
    const url = BASE_URL + "/ar/about/return-exchanges";
    const url_en = BASE_URL + "/en/about/return-exchanges";

    const returnPolicySchema = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "سياسة الاستبدال والاسترجاع واسترداد الأموال في إيرافست",
        "description": "دليل شامل حول مهلة الـ 30 يوماً للاسترجاع في إيرافست، معايير الأهلية لاسترداد الأموال، وإجراءات استبدال المنتجات.",
        "url": url,
        "mainEntity": {
            "@type": "ReturnPolicy",
            "description": "سياسة إيرافست للاسترجاع واسترداد الأموال خلال 30 يوماً من تاريخ التوصيل.",
            "url": url,
            "returnPolicyCountry": "MA",
            "returnPolicyCategory": "http://schema.org/FullRefund",
            "merchantReturnDays": 30,
            "returnFees": "http://schema.org/CustomerPays", 
            "inStoreReturnsAllowed": false,
            "returnMethod": "http://schema.org/ReturnByMail",
            "customerRemorseReturnFees": {
                "@type": "MonetaryAmount",
                "currency": "MAD",
                "value": "0"
            },
            "itemCondition": "http://schema.org/NewCondition", 
            "refundType": "http://schema.org/Money",
            "applicableProductType": "http://schema.org/Product"
        }
    };

    const NEXT_PUBLIC_EMAIL = process.env.NEXT_PUBLIC_EMAIL;
    const NEXT_PUBLIC_PHONE = process.env.NEXT_PUBLIC_PHONE;

    return (
        <div dir="rtl">
            <title>سياسة الاسترجاع والاستبدال خلال 30 يوماً | إيرافست المغرب</title>
            <meta
                name="description"
                content="تقدم إيرافست سياسة استرجاع واستبدال مرنة لمدة 30 يوماً على المنتجات غير المستخدمة. تعرف على كيفية تقديم طلب استرجاع، شروط رد الأموال، وقواعد الشحن."
            />
            <link rel="canonical" href={url} />
            <link rel="alternate" href={url_en} hrefLang="en" />
            <link rel="alternate" href={url} hrefLang="ar" />
            
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(returnPolicySchema) }}
            />

            <HeaderSlim />

            <section className="abt-section">
                <div className="container">
                    
                    {/* المقدمة */}
                    <div className="service">
                        <h1 className="privacy-title">سياسة الاستبدال والاسترجاع واسترداد الأموال (30 يوماً)</h1>
                        <p className="para">
                            في <strong>إيرافست (Eravist)</strong>، رضاكم هو هدفنا الأسمى. نحن نعلم أن اختيار الحقيبة المثالية قد يتطلب أحياناً رؤيتها وتجربتها، ولذلك نقدم لكم سياسة استرجاع واستبدال مرنة وعادلة لمدة <strong>30 يوماً</strong>. تهدف هذه السياسة إلى حماية حقوقكم كعملاء وضمان تقديم خدمة تليق بمستوى تطلعاتكم، مع الالتزام التام بقوانين حماية المستهلك المعمول بها.
                        </p>
                    </div>

                    {/* شروط الأهلية */}
                    <div className="service">
                        <h2 className="privacy-subtitle">1. معايير الأهلية ومهلة الـ 30 يوماً</h2>
                        <p className="para">
                            يمكنكم طلب استرجاع أو استبدال المنتجات خلال <strong>30 يوماً تقويمياً</strong> من تاريخ استلام الطلب، بشرط استيفاء المعايير التالية:
                        </p>
                        <ul className="ul">
                            <li>أن يكون المنتج في حالته الأصلية، غير مستخدم، ولم يتم ارتداؤه أو غسله.</li>
                            <li>يجب أن ترفق كافة الملصقات الأصلية (Tags) والعلبة الأصلية وأي ملحقات أو كتيبات كانت مع المنتج.</li>
                            <li>المنتجات المخصصة (التي تم تعديلها بناءً على طلب خاص) لا يمكن استرجاعها إلا في حال وجود عيب مصنعي.</li>
                            <li>العروض الترويجية و"التصفية النهائية" قد تخضع لشروط خاصة تظهر وقت الشراء.</li>
                        </ul>
                        <p className="para">
                            نحتفظ بالحق في رفض أي مرتجع لا يستوفي الشروط المذكورة أعلاه، أو قد يتم تطبيق رسوم إعادة تخزين في حالات استثنائية إذا كان المنتج قد تضرر بسبب سوء المناولة من طرف العميل.
                        </p>
                    </div>

                    {/* خطوات الاسترجاع */}
                    <div className="service">
                        <h2 className="privacy-subtitle">2. كيفية بدء عملية الاسترجاع أو الاستبدال</h2>
                        <p className="para">لضمان معالجة طلبكم بسرعة، يرجى اتباع الخطوات البسيطة التالية:</p>
                        <ul className="ul">
                            <li>تواصلوا مع فريق دعم العملاء عبر البريد الإلكتروني: <strong>{NEXT_PUBLIC_EMAIL}</strong> أو عبر الواتساب.</li>
                            <li>يرجى تزويدنا برقم الطلب، وصور للمنتج إذا كان السبب هو وجود عيب مصنعي.</li>
                            <li>سيقوم فريقنا بمراجعة الطلب وتزويدكم بتعليمات الشحن وعنوان المستودع المخصص لاستلام المرتجعات.</li>
                        </ul>
                        <p className="para">
                            يرجى عدم إرسال أي منتج دون الحصول على موافقة مسبقة من فريق الدعم، حيث إن الطرود التي تصل دون "رقم ترشيح الاسترجاع" قد يتم رفضها أو يتأخر معالجتها.
                        </p>
                    </div>

                    {/* تكاليف الشحن */}
                    <div className="service">
                        <h2 className="privacy-subtitle">3. تكاليف شحن المرتجعات</h2>
                        <p className="para">
                            <strong>في حالة تغيير الرأي (الرغبة في لون أو موديل آخر):</strong> يتحمل العميل تكلفة شحن المنتج المرتجع إلينا. نحن ننصح دائماً باستخدام شركة شحن توفر خدمة التتبع لضمان وصول الطرد بأمان.
                        </p>
                        <p className="para">
                            <strong>في حالة وجود عيب مصنعي أو خطأ في الطلب:</strong> تتحمل إيرافست كافة تكاليف الشحن. سنقوم بإرسال مندوب لاستلام المنتج منك أو تزويدك بملصق شحن مدفوع مسبقاً دون أي تكلفة إضافية عليك.
                        </p>
                    </div>

                    {/* معالجة المبالغ */}
                    <div className="service">
                        <h2 className="privacy-subtitle">4. معالجة استرداد الأموال والجدول الزمني</h2>
                        <p className="para">
                            بمجرد وصول المنتج إلى مستودعاتنا وفحصه للتأكد من سلامته، سيتم البدء في إجراءات رد المبلغ كالتالي:
                        </p>
                        <ul className="ul">
                            <li>تتم إعادة الأموال إلى وسيلة الدفع الأصلية (البطاقة البنكية أو الحساب) خلال <strong>5 إلى 7 أيام عمل</strong>.</li>
                            <li>في حالة "الدفع عند الاستلام"، يتم رد المبلغ عبر تحويل بنكي إلى حساب العميل أو عبر قسيمة شراء (حسب رغبة العميل).</li>
                            <li>رسوم الشحن الأصلية غير قابلة للاسترداد، إلا في حال كان الاسترجاع بسبب خطأ من طرفنا.</li>
                        </ul>
                    </div>

                    {/* الاستبدال */}
                    <div className="service">
                        <h2 className="privacy-subtitle">5. سياسة الاستبدال السريع</h2>
                        <p className="para">
                            إذا كنت ترغب في استبدال منتج بآخر (لون أو مقاس مختلف)، فإن أسرع طريقة هي اتباع خطوات الاسترجاع للمنتج الأول، ثم القيام بطلب جديد عبر الموقع. هذا يضمن حجز المنتج الجديد لك قبل نفاذ الكمية. يمكننا أيضاً التنسيق للاستبدال المباشر عبر خدمات التوصيل لدينا في المدن الكبرى بالمغرب.
                        </p>
                    </div>

                    {/* المنتجات المتضررة */}
                    <div className="service">
                        <h2 className="privacy-subtitle">6. التعامل مع المنتجات المتضررة عند الوصول</h2>
                        <p className="para">
                            إذا استلمت طرداً يبدو متضرراً من الخارج، يرجى توثيق ذلك بالصور قبل فتحه. إذا وجدت المنتج معيباً، يجب إخطارنا خلال <strong>7 أيام</strong> من الاستلام كحد أقصى. سنقوم باستبدال المنتج فوراً وبشكل مجاني تماماً.
                        </p>
                    </div>

                    {/* المنتجات غير القابلة للاسترجاع */}
                    <div className="service">
                        <h2 className="privacy-subtitle">7. المنتجات غير القابلة للاسترجاع (البيع النهائي)</h2>
                        <p className="para">
                            لأسباب تتعلق بالنظافة العامة أو طبيعة المنتج، لا يمكن استرجاع الفئات التالية:
                        </p>
                        <ul className="ul">
                            <li>بطاقات الهدايا (Gift Cards).</li>
                            <li>المنتجات التي تم استخدامها بشكل واضح أو فقدت تغليفها الأصلي.</li>
                            <li>المنتجات المشتراة خلال "التصفيات النهائية" والتي تم وضع علامة "غير قابلة للاسترجاع" عليها.</li>
                        </ul>
                    </div>

                    {/* إلغاء الطلب */}
                    <div className="service">
                        <h2 className="privacy-subtitle">8. سياسة إلغاء الطلب</h2>
                        <p className="para">
                            يمكنكم إلغاء الطلب مجاناً قبل خروجه من مستودعنا للشحن. بمجرد تسليم الطلب لشركة الشحن، لا يمكن إلغاؤه، ولكن يمكنكم اتباع إجراءات الاسترجاع بعد استلامه. للإلغاء، يرجى الاتصال بنا <strong>فوراً</strong> عبر الهاتف أو الواتساب.
                        </p>
                    </div>

                    {/* دعم العملاء */}
                    <div className="service">
                        <h2 className="privacy-subtitle">9. تواصل مع فريق دعم المرتجعات</h2>
                        <p className="para">نحن هنا لخدمتكم وضمان تجربة سلسة، لا تترددوا في طرح أي استفسار:</p>
                        <p className="para"><strong>البريد الإلكتروني:</strong> {NEXT_PUBLIC_EMAIL}</p>
                        <p className="para"><strong>واتساب/هاتف:</strong> {NEXT_PUBLIC_PHONE}</p>
                        <p className="para">ساعات العمل: من الإثنين إلى الجمعة، من 9 صباحاً حتى 6 مساءً.</p>
                    </div>

                </div>
            </section>

            <WhatsAppButton />
            <Footer />
        </div>
    );
}