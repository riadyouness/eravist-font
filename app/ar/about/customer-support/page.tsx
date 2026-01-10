import './../about.css'

import HeaderSlim from '@/app/components/arabic/Header/HeaderSlim'
import Footer from '@/app/components/arabic/Footer/Footer'
import WhatsAppButton from '@/app/components/arabic/Footer/WhatsAppButton';

export const metadata = {
    title: 'من نحن | إيرافست: قصتنا، مهمتنا، وشغفنا بالحقائب الفاخرة',
    description: "اكتشف قصة إيرافست (Eravist). نحن ملتزمون بتقديم حقائب ظهر وإكسسوارات فاخرة وعالية الجودة مصممة لتلائم نمط الحياة العصري في المغرب.",
    alternates: {
        canonical: 'https://www.eravist.com/ar/about',
        languages: {
            'en': 'https://www.eravist.com/en/about',
            'fr': 'https://www.eravist.com/fr/about',
            'ar': 'https://www.eravist.com/ar/about',
            'x-default': 'https://www.eravist.com/en/about',
        },
    },
};

export default async function CustomerPage() {
    const NEXT_PUBLIC_EMAIL = process.env.NEXT_PUBLIC_EMAIL;
    const NEXT_PUBLIC_EMAIL_2 = process.env.NEXT_PUBLIC_EMAIL_2;
    const NEXT_PUBLIC_EMAIL_3 = process.env.NEXT_PUBLIC_EMAIL_3;
    const NEXT_PUBLIC_PHONE = process.env.NEXT_PUBLIC_PHONE;

    return (
        <div dir="rtl">
            <HeaderSlim />

            <section className="abt-section">
                <div className="container">
                    
                    {/* المقدمة والعنوان الرئيسي */}
                    <div className="service">
                        <h1 className="privacy-title">إيرافست: قصتنا، مهمتنا، والتزامنا بتقديم الأفضل</h1>
                        <p className="para">
                            مرحباً بكم في <strong>إيرافست (Eravist)</strong>، الوجهة الأولى للباحثين عن التميز والعملية في آن واحد. نحن لسنا مجرد متجر للحقائب، بل نحن فريق شغوف يسعى لإعادة تعريف الطريقة التي يحمل بها الناس أدواتهم اليومية. في إيرافست، نؤمن بأن الحقيبة ليست مجرد إكسسوار، بل هي رفيق درب يسهل حياتك، ينظم يومك، ويعكس هويتك وتطلعاتك.
                        </p>
                        <p className="para">
                            منذ انطلاقتنا، وضعنا نصب أعيننا هدفاً واحداً: سد الفجوة في السوق المغربي من خلال توفير حقائب ظهر، منظمات، وإكسسوارات تجمع بين التصميم العصري الأنيق والتحمل الفائق الذي يتطلبه الاستخدام الشاق.
                        </p>
                    </div>

                    {/* 1. قصتنا */}
                    <div className="service">
                        <h2 className="privacy-subtitle">1. قصتنا: من فكرة بسيطة إلى علامة تجارية موثوقة</h2>
                        <p className="para">
                            بدأت قصة "إيرافست" بملاحظة بسيطة: صعوبة العثور على حقيبة ظهر تجمع بين "الأناقة الرسمية" للعمل و"المتانة التقنية" للسفر والتحركات اليومية. لاحظنا أن معظم الخيارات المتاحة إما أن تكون تقليدية جداً وتفتقر للمزايا الحديثة، أو أنها ذات جودة لا تدوم طويلاً.
                        </p>
                        <p className="para">
                            من هنا ولد الطموح لتصميم منتجات تلبي احتياجات المسافر العصري، الطالب الطموح، والمهني الذي لا يتنازل عن الجودة. على مر السنين، نمت إيرافست بفضل ثقتكم لتصبح علامة تجارية مرادفة للابتكار، حيث يتم اختيار كل قطعة في مجموعتنا بعناية فائقة لضمان أنها تمثل قمة التطور في عالم الحقائب.
                        </p>
                    </div>

                    {/* 2. مهمتنا وقيمنا */}
                    <div className="service">
                        <h2 className="privacy-subtitle">2. مهمتنا وقيمنا الأساسية</h2>
                        <p className="para">مهمتنا واضحة ومباشرة: تمكين عملائنا من التحرك بحرية وثقة وتنظيم. نحن نحقق ذلك من خلال الالتزام بمجموعة من القيم الراسخة:</p>
                        <ul className="ul">
                            <li><strong>الجودة أولاً:</strong> نحن لا نساوم أبداً على المواد الخام. من السحابات إلى الأقمشة المقاومة للماء، كل تفصيلة تخضع لاختبارات صارمة.</li>
                            <li><strong>التصميم المرتكز على المستخدم:</strong> حقائبنا ليست جميلة فقط؛ بل هي مصممة بذكاء لتشمل جيوباً مخصصة للأجهزة الإلكترونية، مخارج للشحن، وأنظمة مريحة للظهر.</li>
                            <li><strong>الشفافية والنزاهة:</strong> نؤمن ببناء علاقة طويلة الأمد مع عملائنا مبنية على الصدق والوضوح في كل وصف منتج أو سياسة بيع.</li>
                        </ul>
                    </div>

                    {/* 3. لماذا تختار إيرافست؟ */}
                    <div className="service">
                        <h2 className="privacy-subtitle">3. لماذا يفضل العملاء في المغرب "إيرافست"؟</h2>
                        <p className="para">
                            نحن نفهم احتياجات السوق المحلي جيداً. في المغرب، يحتاج العميل إلى حقيبة تتحمل التنقل المستمر، وتحمي أجهزته الثمينة من الأمطار والغبار، وتناسب في الوقت نفسه بيئات العمل والتعليم المختلفة.
                        </p>
                        <ul className="ul">
                            <li><strong>توصيل سريع وموثوق:</strong> نغطي جميع المدن المغربية بشراكات لوجستية قوية لضمان وصول طلبك في أسرع وقت.</li>
                            <li><strong>خدمة عملاء استثنائية:</strong> فريقنا متواجد دائماً للإجابة على استفساراتكم عبر الواتساب أو الهاتف، لأننا نؤمن أن البيع هو بداية العلاقة وليس نهايتها.</li>
                            <li><strong>ضمان الرضا:</strong> بفضل سياسة الاسترجاع المرنة لمدة 30 يوماً، يمكنك الشراء وأنت مطمئن البال.</li>
                        </ul>
                    </div>

                    {/* 4. الابتكار والاستدامة */}
                    <div className="service">
                        <h2 className="privacy-subtitle">4. الابتكار المستمر والتطلع للمستقبل</h2>
                        <p className="para">
                            عالم التكنولوجيا والتنقل يتغير بسرعة، وإيرافست تتطور معه. نحن نبحث دائماً عن أحدث التقنيات في صناعة المنسوجات وأنظمة الأمان (مثل جيوب حماية RFID) لدمجها في منتجاتنا. كما نسعى مستقبلاً لتعزيز توجهنا نحو الاستدامة عبر اختيار مواد صديقة للبيئة تساهم في حماية كوكبنا دون التضحية بالمتانة.
                        </p>
                    </div>

                    {/* 5. شكر خاص لعملائنا */}
                    <div className="service">
                        <h2 className="privacy-subtitle">5. أنتم جزء من عائلتنا</h2>
                        <p className="para">
                            كل تعليق إيجابي، وكل صورة ترسلونها لنا وأنتم تحملون حقائب إيرافست في رحلاتكم أو مكاتبكم، تعطينا الدافع للاستمرار. نحن نعتبر كل عميل شريكاً لنا في النجاح، وآراؤكم هي البوصلة التي توجه تصاميمنا القادمة.
                        </p>
                    </div>

                    {/* 6. معلومات الاتصال */}
                    <div className="service">
                        <h2 className="privacy-subtitle">6. تواصل معنا</h2>
                        <p className="para">يسعدنا دائماً سماع آرائكم واقتراحاتكم. إذا كان لديك أي استفسار حول منتجاتنا أو ترغب في معرفة المزيد عن قصة إيرافست، فلا تتردد في التواصل معنا عبر القنوات التالية:</p>
                        <p className="para"><strong>البريد الإلكتروني الرئيسي:</strong> {NEXT_PUBLIC_EMAIL}</p>
                        <p className="para"><strong>دعم المبيعات:</strong> {NEXT_PUBLIC_EMAIL_2}</p>
                        <p className="para"><strong>الاستفسارات العامة:</strong> {NEXT_PUBLIC_EMAIL_3}</p>
                        <p className="para"><strong>الهاتف / واتساب:</strong> {NEXT_PUBLIC_PHONE}</p>
                        <p className="para">نحن متواجدون لخدمتكم وضمان حصولكم على أفضل تجربة ممكنة.</p>
                    </div>

                </div>
            </section>

            <Footer />
            <WhatsAppButton />
        </div>
    );
}