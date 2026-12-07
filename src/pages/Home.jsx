import { useState } from "react";
import { Link } from "react-router-dom";
import heroImage from "../assets/hero_second.jpeg";
import worshipImage from "../assets/worship.jpeg";
import leaderImage from "../assets/leader_one.jpeg";
import Reveal from "../components/Reveal";
import VisitForm from "../components/VisitForm";




function Home() {
    const [visitFormOpen, setVisitFormOpen] = useState(false);
    return (
        <main>


            <section
                className="hero"
                style={{ backgroundImage: `url(${heroImage})` }}
            >
                <div className="hero-overlay">
                    <div className="hero-content">
                        <p className="hero-eyebrow">
                            WELCOME TO GLIM CITY CAMEROON
                        </p>
                        <h1>
                            Grace Love
                            <br />
                            International Ministries
                        </h1>

                        <p className="hero-description">
                            A place of Prayer, the Word, and the love of Jesus Christ.
                        </p>

                        <div className="hero-actions">
                            <Link to="/visit" className="btn btn-primary">
                                Join Us This Sunday
                            </Link>

                            <a
                                href="https://www.youtube.com/@GLIMTV-bz7dz"
                                className="btn btn-secondary"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Watch on GLIM.TV
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <div className="prayer-service-stage">

            {/* Ministry Prayer Image */}

            <Reveal as="section" className="ministry-transition">
                <div className="ministry-transition-overlay">
                    <div className="ministry-transition-content">
                        <p className="ministry-transition-eyebrow">
                            A PEOPLE OF PRAYER
                        </p>

                        <h2 className="transition-title">
                            A Place of Prayer, Worship &amp; fellowship
                        </h2>

                        <p className="transition-description">
                            Growing together in faith, standing together in prayer,
                            and sharing the love of Jesus Christ.
                        </p>

                    </div>

                </div>

            </Reveal>


            {/* sunday service section */}
            <Reveal as="section" className="service-section" delay={80}>
                <div className="service-container">

                    <div className="service-image">
                        <img src={worshipImage}
                            alt="Grace Love International Ministries"
                        />
                    </div>

                    <div className="service-content">
                        <p className="section-eyebrow">
                            YOU ARE WELCOME
                        </p>

                        <h2>Join Us This Sunday</h2>

                        <p className="service-description">
                            Come and experience a time of prayer, the teaching
                            of God's Word, and fellowship at Grace Love
                            International Ministries.
                        </p>

                        <div className="service-detail">
                            <span className="detail-icon" aria-hidden="true">
                                ◷
                            </span>

                            <div>
                                <h3>Sunday Service</h3>
                                <p>Time 9:00 AM Prompt</p>
                            </div>
                        </div>

                        <div className="service-detail">
                            <span className="detail-icon" aria-hidden="true">
                                ⌖
                            </span>

                            <div>
                                <h3>Our Location</h3>
                                <p>
                                    Main Church - Bonendale Abattoir,
                                    Opposite Petit Bonassama Hospital
                                </p>
                            </div>
                        </div>

                        <div className="service-actions">
                            <a
                                href="https://www.google.com/maps?q=4.1139364,9.6470837&z=17&hl=en"
                                className="btn btn-primary"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Get directions
                            </a>

                            <a
                                href="https://wa.me/+237670025147"
                                className="btn btn-whatsapp"
                                target="_blank"
                                rel="noopener nonreferrer"
                            >
                                Contact Us on whatsapp
                            </a>
                        </div>
                    </div>

                </div>
            </Reveal>
            </div>

            <div className="welcome-stage">
            <Reveal as="section" className="welcome-section" delay={80}>
                <div className="welcome-container">
                    <p className="section-eyebrow">WELCOME TO GLIM</p>

                    <h2>Welcome to Grace Love International Ministries</h2>

                    <div className="welcome-divider" aria-hidden="true"></div>


                    <p className="welcome-text">
                        We are a ministry raised by God to carry His grace and love
                        to the nations. Under the leadership of Bro. Valerie S.N,
                        we gather every Sunday to pray, hear the Word of God, and
                        experience the presence of the Holy Spirit.
                    </p>

                    <p>
                        Whether you are new to faith or have been walking with God
                        for years, you are welcome here.
                    </p>

                    <Link to="/about" className="btn btn-primary welcome-button">
                        Learn More About Us
                    </Link>
                </div>

            </Reveal>

            </div>

            <Reveal as="section" className="leader-section" delay={80}>
                <div className="leader-container">
                    <div className="leader-image-wrapper">
                        <img src={leaderImage}
                            alt="Bro. Valerie S.N Founder & Leader Grace Love International Ministries"
                            className="leader-image"
                            loading="lazy"
                        />
                    </div>

                    <div className="leader-content">
                        <p className="sectiono-eyebrow">MEET THE MAN OF GOD</p>

                        <h2>Bro. Valerie S.N</h2>

                        <p className="leader-role">
                            Founder &amp; Leader
                            <span>Grace Love International Ministries</span>
                        </p>

                        <div className="leader-divider" aria-hidden="true"></div>

                        <p className="leader-description">
                            A servant of God called to lead a people of prayer and love.
                            Through the grace of God, Bro. Valerie continues to teach
                            the Word, raise intercessors, and demonstrate the love of
                            Jesus Christ.

                        </p>

                        <Link to="/about" className="btn btn-primary">
                            Learn About Our Ministry
                        </Link>
                    </div>
                </div>
            </Reveal>





            <Reveal as="section" className="watch-section" delay={80}>
                <div
                    className="watch-background">
                    <div className="watch-overlay">
                        <div className="watch-content">
                            <p className="watch-eyebrow">
                                WORSHIP WITH US - WHEREVER YOU ARE
                            </p>

                            <h2>Watch Live &amp; Message</h2>

                            <p className="watch-description">
                                Experience the anointing wherever you are.
                                Join us live every Sunday and watch past messages on GLIM.TV.
                            </p>

                            <a
                                href="https://www.youtube.com/@GLIMTV-bz7dz"
                                className="btn btn-primary watch-button"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Watch Now on GLIM.TV
                            </a>

                            <p className="watch-note">
                                Connect with GLIM City Cameroon online.
                            </p>
                        </div>
                    </div>
                </div>
            </Reveal>

            { /* Take your next step */}
            <Reveal as="section" className="next-steps-section" delay={80}>
                <div className="next-steps-container">
                    <div className="next-steps-heading">
                        <p className="section-eyebrow">YOUR JOURNEY STARTS HERE</p>

                        <h2>Take Your Next Step</h2>

                        <p>
                            Whether you're visiting for the first time or looking to grow
                            with us, there's a place for you at GLIM.
                        </p>
                    </div>

                    <div className="next-steps-grid">

                        <article className="next-step-card">
                            <div className="next-step-icon" aria-hidden="true">
                                01
                            </div>

                            <h3>Plan Your Visit</h3>

                            <p>
                                Join us for a time of prayer, worship, and the Word of God.
                                We'd love to welcome you.
                            </p>

                            <button type="button" className="next-step-link next-step-button" onClick={() => setVisitFormOpen(true)}>
                                Plan Your Visit
                            </button>
                        </article>

                        <article className="next-step-card">
                            <div className="next-step-icon" aria-hidden="true">
                                02
                            </div>

                            <h3>Join Us in Prayer</h3>

                            <p>
                                Have a payer requests? Connect with us and let our ministry
                                stand with you in prayer.
                            </p>

                            <a
                                href="https://wa.me/+237 670 025 147"
                                className="next-step-link"
                                target="_blank"
                                rel="noopener nonreferrer"
                            >
                                Send a Prayer Request
                            </a>
                        </article>

                        <article className="next-step-card">
                            <div className="next-step-icon" aria-hidden="true">
                                03
                            </div>

                            <h3>Partner With Us</h3>

                            <p>
                                Be part of the work God is doing through Grace Love
                                International Ministries.
                            </p>

                            <Link to="/get-involved" className="next-step-link">
                                Get Involed
                            </Link>
                        </article>

                        <article className="next-step-card">
                            <div className="next-step-icon" aria-hidden="true">
                                04
                            </div>

                            <h3>Follow Us Online</h3>

                            <p>
                                Stay connected with GLIM CITY Cameroon through our online
                                ministry and social media.
                            </p>

                            <a
                                href="https://www.youtube.com/@GLIMTV-bz7dz"
                                className="next-step-link"
                                target="_blank"
                                rel="noopener noreferrer"

                            >
                                Watch on YouTube <span aria-hidden="true"></span>
                            </a>
                        </article>
                    </div>
                </div>
            </Reveal>
            <VisitForm open={visitFormOpen} onClose={() => setVisitFormOpen(false)} />
        </main>
    );
}

export default Home;
