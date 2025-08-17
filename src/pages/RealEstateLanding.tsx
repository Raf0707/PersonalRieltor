import /*React,*/ { useMemo, /*useRef, useState*/ } from "react";
import "./RealEstateLanding.css";
import RussiaMapLeaflet from "../components/RussiaMapLeaflet.tsx";

export default function RealEstateLanding() {
    /*const [isFormSent, setIsFormSent] = useState(false);
    const [loading, setLoading] = useState(false);
    const formRef = useRef<HTMLFormElement | null>(null);*/

    const scrollTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    const year = useMemo(() => new Date().getFullYear(), []);

    /*const handleSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        const name = String(form.get("name") || "").trim();
        const phone = String(form.get("phone") || "").trim();
        if (!name || !phone) {
            alert("Укажите имя и телефон — это обязательно.");
            return;
        }
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setIsFormSent(true);
            formRef.current?.reset();
        }, 900);
    };*/

    return (
        <div className="page">

            {/* Шапка */}
            <header className="top">
                <div className="container row">
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div
                            style={{ width: 34, height: 34, borderRadius: 10, background: "var(--brand)" }}
                        />
                        <div style={{ fontWeight: 900 }}>Личный риелтор</div>
                    </div>
                    <nav>
                        <a onClick={() => scrollTo("services")} href="#services">
                            Услуги
                        </a>
                        <a onClick={() => scrollTo("why")} href="#why">
                            Почему я
                        </a>
                        <a onClick={() => scrollTo("geo")} href="#geo">
                            География
                        </a>
                        <a onClick={() => scrollTo("reviews")} href="#reviews">
                            Отзывы
                        </a>
                        <a onClick={() => scrollTo("contact")} href="#contact" className="pill">
                            Бесплатная консультация
                        </a>
                    </nav>
                </div>
            </header>

            {/* Hero */}
            <section className="hero">
                <div className="container row">
                    <div>
                        <span className="pill">Сделки с недвижимостью под ключ</span>
                        <h1>
                            Помогаю выгодно <span style={{ color: "var(--brand)" }}>купить</span> или быстро{" "}
                            <span style={{ color: "var(--brand)" }}>продать</span> квартиру/дом
                        </h1>
                        <p>
                            Персональный подход, доступ к закрытым базам и партнёрствам, полная юридическая защита и электронная регистрация без очередей.
                        </p>
                        <div className="cta">
                            <button className="btn btn-primary" onClick={() => scrollTo("contact")}>
                                Получить консультацию
                            </button>
                            <button className="btn btn-ghost" onClick={() => scrollTo("services")}>
                                Выбрать услугу
                            </button>
                        </div>
                        <div className="metrics">
                            <div className="metric">
                                <strong>1500+</strong>
                                <span>партнёров среди застройщиков и банков</span>
                            </div>
                            <div className="metric">
                                <strong>200+</strong>
                                <span>офисов по России и за рубежом*</span>
                            </div>
                            <div className="metric">
                                <strong>1000+</strong>
                                <span>партнёров в Москве</span>
                            </div>
                            <div className="metric">
                                <strong>Топ-30</strong>
                                <span>работодателей России**</span>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div
                            className="card"
                            style={{
                                width: "clamp(320px, 50%, 720px)", // 50% по центру, минимум 320px, максимум 720px
                                margin: "0 auto",
                                padding: "24px 28px",
                                height: "auto",
                            }}
                        >
                            <h3>Что вы получите</h3>
                            <ul
                                style={{
                                    margin: 0,
                                    paddingLeft: 18,
                                    color: "#4b5563",
                                    lineHeight: 1.6,
                                    textAlign: "left",
                                    display: "inline-block",
                                }}
                            >
                                <li>Подбор объекта по вашим критериям (вторичка, новостройки, загород).</li>
                                <li>Переговоры и торг, снижение цены и комиссий.</li>
                                <li>Юрист на сделке, проверка чистоты, электронная регистрация.</li>
                                <li>Межрегиональные сделки и переезды «под ключ».</li>
                            </ul>
                            <div style={{ marginTop: 16 }}>
                                <span className="tag">Новостройки</span>
                                <span className="tag">Продажа</span>
                                <span className="tag">Покупка</span>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Услуги */}
            <section id="services" className="section services">
                <div className="container">
                    <h2>Услуги</h2>
                    <p className="lead">
                        Работаю прозрачно и в ваших интересах. Выберите нужное направление — остальное беру на себя.
                    </p>
                    <div className="cards">
                        {[
                            { title: "Покупка квартиры/дома", text: "Подбор, проверка, торг, сопровождение до ключей. Доступ к закрытым лотам." },
                            { title: "Продажа недвижимости", text: "Оценка рынка, упаковка объекта, маркетинг, показы и юридическое сопровождение." },
                            { title: "Новостройки", text: "Бесплатное сопровождение, бонусы от партнёров" },
                            { title: "Юридическое сопровождение", text: "Проверка чистоты, подготовка договора, защита на каждом этапе сделки." },
                            { title: "Коммерческая/Загород", text: "Подберу помещения для бизнеса, коттеджи, участки и дома." },
                        ].map((c, i) => (
                            <div key={i} className="card">
                                <h3>{c.title}</h3>
                                <p>{c.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Почему со мной лучше */}
            <section id="why" className="section why">
                <div className="container">
                    <h2>Почему со мной лучше?</h2>
                    <p className="lead">Опираюсь на сильную партнёрскую экосистему и отвечаю результатом.</p>
                    <div className="items">
                        {[
                            { h: "Гарантия безопасной сделки", p: "Компенсация до 25 млн ₽ при потере права собственности. Сертификат выдаётся покупателям вторичной и загородной недвижимости." },
                            { h: "Гарантия низких цен на новостройки", p: "Покупка без переплат, дополнительные бонусы от партнёров." },
                            { h: "Межрегиональные сделки", p: "Возможность провести сделку в любом городе, где есть офисы партнёров." },
                            { h: "Гарантия правильного выбора", p: "Помогу продать купленную с нами квартиру без комиссии, если поменяются планы." },
                            { h: "Юрист и Э-регистрация", p: "Профессиональные юристы на сделке, оформление онлайн без походов в МФЦ и очередей." },
                        ].map((it, idx) => (
                            <div className="item" key={idx}>
                                <div style={{ width: 18, height: 18, marginTop: 6, background: "var(--brand)", borderRadius: 4 }} />
                                <div>
                                    <strong>{it.h}</strong>
                                    <div style={{ color: "#4b5563" }}>{it.p}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* География */}
            <section id="geo" className="section geo">
                <div className="container">
                    <h2>География и покрытие</h2>
                    <p className="lead">
                        Работаю в Москве и Московской области, реализую межрегиональные сделки по всей России и за рубежом через сеть партнёров.
                    </p>

                    <RussiaMapLeaflet />

                    <div className="badges" style={{ marginTop: 14 }}>
                        <div className="badge">Москва</div>
                        <div className="badge">МО</div>
                        <div className="badge">Россия</div>
                        <div className="badge">СНГ</div>
                        <div className="badge">Электронные сделки</div>
                    </div>
                </div>
            </section>

            {/* Примеры объектов (демо) */}
            <section className="section listings">
                <div className="container">
                    <h2>Недавние кейсы и объекты</h2>
                    <p className="lead">Несколько примеров для демонстрации карточек. Замените на реальные объекты или кейсы.</p>
                    <div className="cards">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="listing-card">
                                <img
                                    src={`https://images.unsplash.com/photo-1502005229762-cf1b2da7c9fb?q=80&w=1200&auto=format&fit=crop`}
                                    alt="Объект"
                                />
                                <div className="body">
                                    <div className="price">от 12,9 млн ₽</div>
                                    <div style={{ color: "#4b5563" }}>2-комн · 57 м² · ЖК «Пример»</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Отзывы */}
            <section id="reviews" className="section reviews">
                <div className="container">
                    <h2>Отзывы клиентов</h2>
                    <div className="grid" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
                        {[
                            "Быстро нашли квартиру мечты, сделали торг и провели регистрацию онлайн. Рекомендую!",
                            "Продал квартиру за 3 недели. Качественные фото, показы и полная юридическая поддержка.",
                        ].map((t, i) => (
                            <div key={i} className="item">
                                {t}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="section faq">
                <div className="container">
                    <h2>Частые вопросы</h2>
                    <details>
                        <summary>Сколько стоит сопровождение при покупке?</summary>
                        <div style={{ color: "#4b5563", marginTop: 8 }}>
                            Условия зависят от задачи и бюджета. Предлагаю бесплатную консультацию: подберём формат и рассчитаем выгоду.
                        </div>
                    </details>
                    <details>
                        <summary>Вы работаете с новостройками?</summary>
                        <div style={{ color: "#4b5563", marginTop: 8 }}>
                            Да. Для клиентов услуги покупки новостроек обычно бесплатны, плюс доступны бонусы от партнёров.
                        </div>
                    </details>
                    <details>
                        <summary>Можно ли провести сделку удалённо?</summary>
                        <div style={{ color: "#4b5563", marginTop: 8 }}>
                            Да, есть электронная регистрация сделки без посещения офисов и очередей.
                        </div>
                    </details>
                </div>
            </section>

            {/* Контакты / связь */}
            <section id="contact" className="section contact">
                <div className="container">
                    <h2>Связаться со мной</h2>
                    <p className="lead">Напишите в удобный мессенджер — отвечу в течение рабочего дня.</p>

                    <div
                        style={{
                            display: "flex",
                            gap: 16,
                            justifyContent: "center",
                            marginTop: 24,
                            flexWrap: "wrap",
                        }}
                    >
                        <button
                            type="button"
                            className="btn btn-ghost"
                            onClick={() => window.open("https://t.me/username_here", "_blank")}
                        >
                            Написать в Telegram
                        </button>

                        <button
                            type="button"
                            className="btn btn-ghost"
                            onClick={() => window.open("https://wa.me/70000000000", "_blank")}
                        >
                            Написать в WhatsApp
                        </button>
                    </div>
                </div>
            </section>

            <div className="card" style={{ maxWidth: 800, margin: "0 auto" }}>
                            <h3>Обо мне</h3>
                            <p className="lead" style={{ marginTop: 8 }}>
                                Эксперт по недвижимости с опытом в продаже и покупке квартир, новостроек и загородных домов. Работаю в партнёрстве с крупной федеральной экосистемой.
                            </p>
                            <ul style={{ margin: 0, paddingLeft: 18, color: "#4b5563", lineHeight: 1.7, textAlign:'left', display:'inline-block' }}>
                                <li>Концентрируюсь на выгоде и безопасности клиента.</li>
                                <li>Знаю, как торговаться и где экономить на сделке.</li>
                                <li>Экосистема партнёров: банки, застройщики, юристы, оценщики.</li>
                            </ul>
                            <div style={{ marginTop: 14, display: "flex", gap: 10, flexWrap: "wrap", justifyContent:'center' }}>
                                <span className="badge">Э-регистрация</span>
                                <span className="badge">Бонусы на новостройки</span>
                            </div>
                        </div>


            {/* Подвал */}
            <footer>
                <div className="container">
                    <div>© {year} Личный риелтор. Все права защищены.</div>
                    <div style={{ maxWidth: 700 }}>
                    </div>
                </div>
            </footer>
        </div>
    );
}
