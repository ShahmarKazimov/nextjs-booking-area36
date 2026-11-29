import { buildAlternates, localizedUrl, ogLocale, OG_IMAGE, pick } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;

  const title = pick(locale, { en: "About Area36 | Premium Villas", az: "Area36 Haqqında | Premium Villalar", ru: "О компании Area36 | Премиальные виллы" });
  const description = pick(locale, { en: "AREA36 is a platform operating in the presentation and reservation of premium villas and holiday homes in Azerbaijan.", az: "AREA36 Azərbaycanda premium villa və istirahət evlərinin təqdimatı və rezervasiyası sahəsində fəaliyyət göstərən platformadır.", ru: "AREA36 — платформа по представлению и бронированию премиальных вилл и домов для отдыха в Азербайджане." });

  return {
    title: { absolute: title },
    description,
    alternates: buildAlternates(locale, "/about"),
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
    openGraph: {
      type: "website",
      siteName: "Area36",
      title,
      description,
      url: localizedUrl(locale, "/about"),
      locale: ogLocale(locale),
      images: [OG_IMAGE],
    },
  };
}

const BOOKING_RATINGS = [
  { name: "Family Chalet", reviews: 100, score: "9.2" },
  { name: "Royal Chalet", reviews: 110, score: "9.5" },
  { name: "Golden Loft", reviews: 17, score: "9.8" },
  { name: "Magnolia Harmony", reviews: 70, score: "9.8" },
  { name: "Milano Deluxe", reviews: 71, score: "9.2" },
  { name: "Luxury Chalet", reviews: 16, score: "9.9" },
  { name: "Falcon Chalet", reviews: 177, score: "9.5" },
];

export default async function AboutPage({ params }) {
  const { locale } = await params;
  const t = (o) => pick(locale, o);

  const H2 = "text-2xl font-bold text-gray-900 mb-4";

  const features = [
    {
      h: t({ en: "Direct management", az: "Birbaşa idarəetmə", ru: "Прямое управление" }),
      p: t({
        en: "We are not an intermediary. Some of our homes belong to us, and the others we manage under long-term lease. From cleaning to technical service, from welcoming guests to daily supervision, every process is the responsibility of our own team.",
        az: "Biz vasitəçi deyilik. Evlərimizin bir qismi özümüzə məxsusdur, digərlərini isə uzunmüddətli icarə əsasında idarə edirik. Təmizlikdən texniki xidmətə, qonaqların qarşılanmasından gündəlik nəzarətə qədər bütün proseslər öz komandamızın məsuliyyətindədir.",
        ru: "Мы не посредники. Часть домов принадлежит нам, остальными мы управляем на условиях долгосрочной аренды. От уборки и технического обслуживания до встречи гостей и ежедневного контроля — за всё отвечает наша собственная команда.",
      }),
    },
    {
      h: t({ en: "Our own laundry", az: "Öz çamaşırxanamız", ru: "Собственная прачечная" }),
      p: t({
        en: "Bed linen and towels are washed in our own laundry. The fact that a number of hotels, guesthouses and restaurants in the region also trust our laundry service shows how much importance we give to our work.",
        az: "Yataq dəstləri və dəsmallar öz çamaşırxanamızda yuyulur. Bölgədəki bir sıra otel, qonaq evi və restoranların da çamaşırxana xidmətimizə etibar etməsi işimizə verdiyimiz önəmin göstəricisidir.",
        ru: "Постельное бельё и полотенца стираются в нашей собственной прачечной. То, что ряд отелей, гостевых домов и ресторанов региона также доверяет нашей прачечной, говорит о том, насколько серьёзно мы относимся к работе.",
      }),
    },
    {
      h: t({ en: "Quality control", az: "Keyfiyyətə nəzarət", ru: "Контроль качества" }),
      p: t({
        en: "Before every new guest arrives, we check the cleanliness of the home, the plumbing, the equipment and other important details. Our goal is that guests do not face any technical or household problem during their stay.",
        az: "Hər yeni qonağın gəlişindən əvvəl evlərin təmizliyi, santexnika sistemi, avadanlıqları və digər vacib detallar yoxlanılır. Məqsədimiz qonaqlarımızın qaldıqları müddətdə heç bir texniki və məişət problemi ilə qarşılaşmamasıdır.",
        ru: "Перед заездом каждого нового гостя проверяются чистота дома, сантехника, оборудование и другие важные детали. Наша цель — чтобы во время проживания гости не сталкивались ни с какими техническими и бытовыми проблемами.",
      }),
    },
    {
      h: t({ en: "Comfort in all four seasons", az: "Dörd fəsil komfort", ru: "Комфорт в любое время года" }),
      p: t({
        en: "With underfloor heating, air conditioning and fully equipped living spaces, we make comfortable rest possible in every season. In winter, the temperature in our homes is kept at no less than 22°C.",
        az: "İsti döşəmə sistemi, kondisioner və tam təchiz olunmuş yaşayış məkanları ilə ilin bütün fəsillərində rahat istirahət imkanı yaradırıq. Qış aylarında evlərimizdə temperatur ən azı 22°C səviyyəsində saxlanılır.",
        ru: "Тёплые полы, кондиционеры и полностью оборудованные жилые пространства позволяют отдыхать с комфортом в любое время года. Зимой температура в наших домах поддерживается на уровне не ниже 22°C.",
      }),
    },
    {
      h: t({ en: "Thoughtful choice of location", az: "Düşünülmüş məkan seçimi", ru: "Продуманный выбор места" }),
      p: t({
        en: "We prefer to place our homes in Gabala in areas with convenient access to nature, mountain views and the town centre. Three of our homes standing side by side allow several families and large groups to stay together in the same area.",
        az: "Qəbələdəki evlərimizi təbiətə, dağ mənzərələrinə və şəhər mərkəzinə əlverişli yaxınlığı olan ərazilərdə yerləşdirməyə üstünlük veririk. Üç evimizin yan-yana yerləşməsi bir neçə ailənin və böyük qrupların eyni ərazidə birlikdə istirahət etməsinə imkan yaradır.",
        ru: "Дома в Габале мы стараемся размещать в местах с удобной близостью к природе, горным видам и центру города. Три наших дома стоят рядом, поэтому несколько семей и большие компании могут отдыхать вместе на одной территории.",
      }),
    },
  ];

  return (
    <div className="min-h-screen pt-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-[#1c1a17] px-8 py-12 text-white text-center">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            {t({ en: "About us", az: "Haqqımızda", ru: "О нас" })}
          </h1>
          <p className="mt-3 text-lg text-white/80">
            {t({ en: "Beautiful places create unforgettable memories.", az: "Gözəl məkanlar unudulmaz xatirələr yaradır.", ru: "Красивые места создают незабываемые воспоминания." })}
          </p>
        </div>

        <div className="p-8 md:p-12 space-y-12 text-gray-700 leading-relaxed text-lg">
          <section className="space-y-4">
            <h2 className={H2}>{t({ en: "Our story", az: "Hekayəmiz", ru: "Наша история" })}</h2>
            <p>{t({ en: "Our story began in Gabala in 2015.", az: "Hekayəmiz 2015-ci ildə Qəbələdə başladı.", ru: "Наша история началась в Габале в 2015 году." })}</p>
            <p>
              {t({
                en: "Believing in the tourism potential of the region, we started with tour and transfer services. Over time we expanded our activity and began to offer our guests living spaces with different concepts.",
                az: "Bölgənin turizm potensialına inanaraq fəaliyyətimizə tur və transfer xidmətləri ilə başladıq. Zamanla fəaliyyətimizi genişləndirərək qonaqlarımıza fərqli konsepsiyalı yaşayış məkanları təqdim etməyə başladıq.",
                ru: "Веря в туристический потенциал региона, мы начали с туров и трансферов. Со временем мы расширили деятельность и стали предлагать гостям жильё разных концепций.",
              })}
            </p>
            <p>
              {t({
                en: "The experience we have gained over the years, the trust of our guests and the importance we give to service quality played a key role in shaping Area36. Today our goal is to offer every guest who comes to Gabala a comfortable, reliable and memorable holiday experience.",
                az: "İllər ərzində qazandığımız təcrübə, qonaqlarımızın etimadı və xidmət keyfiyyətinə verdiyimiz önəm Area36-nın formalaşmasında əsas rol oynadı. Bu gün məqsədimiz Qəbələyə gələn hər qonağa rahat, etibarlı və yadda qalan istirahət təcrübəsi təqdim etməkdir.",
                ru: "Опыт, накопленный за эти годы, доверие наших гостей и внимание к качеству сервиса сыграли ключевую роль в становлении Area36. Сегодня наша цель — подарить каждому гостю Габалы комфортный, надёжный и запоминающийся отдых.",
              })}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className={H2}>{t({ en: "The meaning of the name Area36", az: "Area36 adının mənası", ru: "Что означает название Area36" })}</h2>
            <p>
              {t({
                en: "The name Area36 is inspired by the combination of two different ideas: our native Gabala and human memory.",
                az: "Area36 adı iki fərqli anlayışın birləşməsindən ilhamlanıb: doğma Qəbələmiz və insan yaddaşı.",
                ru: "Название Area36 вдохновлено соединением двух разных идей: нашей родной Габалы и человеческой памяти.",
              })}
            </p>
            <p>
              {t({
                en: "36 is the code of Gabala in Azerbaijan's vehicle registration system. This number expresses our attachment to the region, our roots and our belonging.",
                az: "36 Azərbaycanın avtomobil qeydiyyat sistemində Qəbələnin kodudur. Bu rəqəm bölgəyə bağlılığımızı, köklərimizi və mənsubiyyətimizi ifadə edir.",
                ru: "36 — это код Габалы в системе регистрации автомобилей Азербайджана. Это число выражает нашу привязанность к региону, наши корни и принадлежность.",
              })}
            </p>
            <p>
              {t({
                en: "Area36 is also associated with Brodmann area 36 in brain anatomy. This area is part of the brain network related to memory, recognition and spatial perception.",
                az: "Area36 isə beyin anatomiyasında Brodmann sahəsi 36 ilə də əlaqələndirilir. Bu sahə yaddaş, tanıma və məkan qavrayışı ilə əlaqəli beyin şəbəkəsinin bir hissəsidir.",
                ru: "Area36 также связывают с полем Бродмана 36 в анатомии мозга. Эта область входит в сеть мозга, связанную с памятью, узнаванием и восприятием пространства.",
              })}
            </p>
            <p>
              {t({
                en: "This idea matches our philosophy: the real value of a journey lies not only in the places visited, but in the memories a person takes away.",
                az: "Bu ideya bizim fəlsəfəmizlə üst-üstə düşür: səyahətin əsl dəyəri yalnız ziyarət edilən məkanlarda deyil, insanın özü ilə apardığı xatirələrdədir.",
                ru: "Эта идея совпадает с нашей философией: настоящая ценность путешествия не только в посещённых местах, но и в воспоминаниях, которые человек увозит с собой.",
              })}
            </p>
          </section>

          <section>
            <h2 className={H2}>{t({ en: "What sets us apart?", az: "Bizi fərqləndirən nədir?", ru: "Чем мы отличаемся?" })}</h2>
            <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
              {features.map((f) => (
                <div key={f.h}>
                  <h3 className="font-bold text-gray-900 mb-1">{f.h}</h3>
                  <p className="text-base">{f.p}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className={H2}>{t({ en: "Pool quality", az: "Hovuz keyfiyyəti", ru: "Качество бассейнов" })}</h2>
            <p>
              {t({
                en: "For us, the quality of a pool is not measured only by how clear the water looks. Our main attention is on the chemical composition of the water, the pH balance, the disinfection level and hygiene indicators. Before every new guest arrives, the main parameters of the pool water are checked and their compliance with the relevant standards is kept under control.",
                az: "Bizim üçün hovuzun keyfiyyəti yalnız suyun şəffaflığı ilə ölçülmür. Əsas diqqətimiz suyun kimyəvi tərkibinə, pH balansına, dezinfeksiya səviyyəsinə və gigiyenik göstəricilərinə yönəlib. Hər yeni qonağın gəlişindən əvvəl hovuz suyunun əsas parametrləri yoxlanılır və müvafiq normalara uyğunluğu nəzarətdə saxlanılır.",
                ru: "Для нас качество бассейна определяется не только прозрачностью воды. Главное внимание мы уделяем химическому составу воды, балансу pH, уровню дезинфекции и гигиеническим показателям. Перед заездом каждого нового гостя проверяются основные параметры воды, а их соответствие нормам остаётся под контролем.",
              })}
            </p>
            <p>
              {t({
                en: "In our heated pools the water temperature is kept at no less than 32°C.",
                az: "İsti hovuzlarımızda suyun temperaturu ən azı 32°C səviyyəsində saxlanılır.",
                ru: "В наших бассейнах с подогревом температура воды поддерживается на уровне не ниже 32°C.",
              })}
            </p>
            <p className="italic">
              {t({
                en: "Because real quality sometimes hides in details the eye cannot see.",
                az: "Çünki həqiqi keyfiyyət bəzən gözlə görünməyən detallarda gizlənir.",
                ru: "Ведь настоящее качество порой скрывается в деталях, которых не видно глазом.",
              })}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className={H2}>{t({ en: "Direct booking and transparent prices", az: "Birbaşa rezervasiya və şəffaf qiymətlər", ru: "Прямое бронирование и прозрачные цены" })}</h2>
            <p>
              {t({
                en: "We believe that choosing a daily-rental home or villa in Gabala should not be a complicated process.",
                az: "Biz inanırıq ki, Qəbələdə günlük kirayə ev və ya villa seçmək mürəkkəb proses olmamalıdır.",
                ru: "Мы считаем, что выбор дома или виллы посуточно в Габале не должен быть сложным.",
              })}
            </p>
            <p>
              {t({
                en: "That is why on area36.az we openly present the free and booked dates, daily prices, photos and detailed information for all our homes.",
                az: "Buna görə də area36.az saytında bütün evlərimizin boş və dolu tarixlərini, günlük qiymətlərini, fotoşəkillərini və ətraflı məlumatlarını açıq şəkildə təqdim edirik.",
                ru: "Поэтому на сайте area36.az мы открыто показываем свободные и занятые даты, цены за сутки, фотографии и подробную информацию обо всех наших домах.",
              })}
            </p>
            <p>
              {t({
                en: "Unlike the extra guest fees that may apply when booking on other platforms, when you book directly with us you can choose your home without paying any extra platform commission.",
                az: "Digər platformalarda rezervasiya zamanı tətbiq oluna bilən əlavə qonaq komissiyalarından fərqli olaraq, birbaşa bizimlə rezervasiya etdikdə belə əlavə platforma komissiyası ödəmədən evinizi seçə bilərsiniz.",
                ru: "В отличие от дополнительных комиссий для гостей, которые могут взиматься на других платформах, при прямом бронировании у нас вы выбираете дом без оплаты дополнительной комиссии платформы.",
              })}
            </p>
            <p>
              {t({
                en: "There is no need to call or wait for a reply to learn the prices. All the information is available. Make your choice, see the price and complete your reservation with ease.",
                az: "Qiymətləri öyrənmək üçün zəng etməyə və ya mesaj gözləməyə ehtiyac yoxdur. Bütün məlumatlar əlçatandır. Seçiminizi edin, qiyməti görün və rezervasiyanızı rahatlıqla tamamlayın.",
                ru: "Чтобы узнать цены, не нужно звонить или ждать ответа на сообщение. Вся информация доступна. Сделайте выбор, посмотрите цену и спокойно завершите бронирование.",
              })}
            </p>
            <p className="font-semibold text-gray-900">
              {t({
                en: "Transparent prices, real availability and direct booking.",
                az: "Şəffaf qiymətlər, real əlçatanlıq və birbaşa rezervasiya.",
                ru: "Прозрачные цены, реальная доступность и прямое бронирование.",
              })}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className={H2}>{t({ en: "The trust of our guests", az: "Qonaqlarımızın etimadı", ru: "Доверие наших гостей" })}</h2>
            <p>
              {t({
                en: "The high ratings we have collected on various platforms over the years show the trust our guests place in us.",
                az: "İllər ərzində müxtəlif platformalarda topladığımız yüksək qiymətləndirmələr qonaqlarımızın bizə göstərdiyi etimadın göstəricisidir.",
                ru: "Высокие оценки, собранные нами за эти годы на разных платформах, показывают, как сильно нам доверяют гости.",
              })}
            </p>

            <h3 className="font-bold text-gray-900 pt-2">
              {t({ en: "Airbnb – our personal host profile", az: "Airbnb – Şəxsi ev sahibi profilimiz", ru: "Airbnb — наш личный профиль хозяина" })}
            </h3>
            <p>
              {t({
                en: "4.89/5.00 based on 118 reviews.",
                az: "118 qiymətləndirmə əsasında 4.89/5.00 bal.",
                ru: "4.89/5.00 на основе 118 отзывов.",
              })}
            </p>

            <h3 className="font-bold text-gray-900 pt-2">
              {t({ en: "Booking.com – our properties", az: "Booking.com – Obyektlərimiz", ru: "Booking.com — наши объекты" })}
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full max-w-xl text-base border border-gray-100">
                <thead className="bg-gray-50 text-gray-900">
                  <tr>
                    <th className="text-left font-semibold px-4 py-2">{t({ en: "Property", az: "Obyekt", ru: "Объект" })}</th>
                    <th className="text-right font-semibold px-4 py-2">{t({ en: "Reviews", az: "Rəy sayı", ru: "Отзывов" })}</th>
                    <th className="text-right font-semibold px-4 py-2">{t({ en: "Score", az: "Bal", ru: "Оценка" })}</th>
                  </tr>
                </thead>
                <tbody>
                  {BOOKING_RATINGS.map((r) => (
                    <tr key={r.name} className="border-t border-gray-100">
                      <td className="px-4 py-2">{r.name}</td>
                      <td className="px-4 py-2 text-right">{r.reviews}</td>
                      <td className="px-4 py-2 text-right">{r.score}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              {t({
                en: "For us, the greatest success is not only high ratings, but the guests who choose us again and recommend us to others.",
                az: "Bizim üçün ən böyük uğur yalnız yüksək qiymətləndirmələr deyil, bizi yenidən seçən və başqalarına tövsiyə edən qonaqlarımızdır.",
                ru: "Для нас главный успех — не только высокие оценки, но и гости, которые выбирают нас снова и рекомендуют другим.",
              })}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className={H2}>{t({ en: "Easy access and extra services", az: "Rahat giriş və əlavə xidmətlər", ru: "Удобный заезд и дополнительные услуги" })}</h2>
            <p>
              {t({
                en: "Our guests can enter the homes independently using a video guide sent in advance and a key safe. A personal welcome by our staff can also be arranged on request.",
                az: "Qonaqlarımız əvvəlcədən göndərilən video təlimat və açar seyfi vasitəsilə evlərə müstəqil daxil ola bilərlər. İstəyə uyğun olaraq əməkdaşlarımız tərəfindən fərdi qarşılanma da təşkil olunur.",
                ru: "Гости могут самостоятельно заселиться по заранее отправленной видеоинструкции и с помощью сейфа для ключей. По желанию наши сотрудники организуют личную встречу.",
              })}
            </p>
            <p>
              {t({
                en: "We offer Baku–Gabala transfers, pick-up from the railway station and private tours around Gabala. We provide service in Azerbaijani, English, Russian and Arabic.",
                az: "Bakı–Qəbələ transferi, dəmiryolu vağzalından qarşılanma və Qəbələ ətrafında fərdi turlar təklif edirik. Azərbaycan, ingilis, rus və ərəb dillərində xidmət göstəririk.",
                ru: "Мы предлагаем трансфер Баку–Габала, встречу на железнодорожном вокзале и индивидуальные туры по окрестностям Габалы. Обслуживаем на азербайджанском, английском, русском и арабском языках.",
              })}
            </p>
          </section>

          <p className="text-center text-xl font-semibold text-gray-900 pt-4 border-t border-gray-100">
            {t({
              en: "Area36 — places change, memories stay.",
              az: "Area36 — Məkanlar dəyişir, xatirələr qalır.",
              ru: "Area36 — места меняются, воспоминания остаются.",
            })}
          </p>

          <div className="bg-gray-50 rounded-xl p-6 md:p-8 border border-gray-100">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              {t({ en: "Contact", az: "Əlaqə", ru: "Контакты" })}
            </h2>
            <div className="space-y-4 text-base">
              <p className="flex items-center">
                <span className="font-medium w-24 text-gray-900">{t({ en: "Phone:", az: "Telefon:", ru: "Телефон:" })}</span>
                <a href="tel:+994552904045" className="text-gray-900 hover:text-black font-semibold underline underline-offset-4 decoration-gray-300 hover:decoration-black transition-colors">
                  +994 55 290 40 45
                </a>
              </p>
              <p className="flex items-center">
                <span className="font-medium w-24 text-gray-900">{t({ en: "Email:", az: "E-poçt:", ru: "Эл. почта:" })}</span>
                <a href="mailto:info@area36.az" className="text-gray-900 hover:text-black font-semibold underline underline-offset-4 decoration-gray-300 hover:decoration-black transition-colors">
                  info@area36.az
                </a>
              </p>
              <p className="flex items-center">
                <span className="font-medium w-24 text-gray-900">{t({ en: "Address:", az: "Ünvan:", ru: "Адрес:" })}</span>
                <span>{t({ en: "Gabala, Azerbaijan", az: "Qəbələ, Azərbaycan", ru: "Габала, Азербайджан" })}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
