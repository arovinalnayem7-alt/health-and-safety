import { useEffect } from "react";

export default function LandingPage() {
    useEffect(() => {
        // Mobile menu toggle
        const menuToggle = document.getElementById("menu-toggle");
        const mobileMenu = document.getElementById("mobile-menu");
        menuToggle?.addEventListener("click", () => {
            mobileMenu?.classList.toggle("hidden");
        });

        // Smooth Slider Logic
        const slides = document.querySelectorAll<HTMLDivElement>(".slider-item");
        let currentSlide = 0;

        const showSlide = (index: number) => {
            slides.forEach((slide, i) => {
                slide.classList.remove("active");
                slide.style.opacity = "0";
                if (i === index) {
                    slide.classList.add("active");
                    setTimeout(() => (slide.style.opacity = "1"), 50);
                }
            });
        };

        const nextSlide = () => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        };

        if (slides.length > 0) {
            showSlide(currentSlide);
            setInterval(nextSlide, 8000);
        }

        // Scroll Animation
        const observerOptions = {
            root: null,
            rootMargin: "0px",
            threshold: 0.1,
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.remove("scroll-animate-hidden");
                    entry.target.classList.add("scroll-animate-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        const elementsToAnimate = [
            document.getElementById("engineer-section"),
            document.getElementById("services-header"),
            ...Array.from(document.querySelectorAll("#service-cards-container > div")),
        ].filter((el): el is HTMLElement => el !== null);

        elementsToAnimate.forEach((el) => {
            if (el.id !== "engineer-section") el.classList.add("scroll-animate-hidden");
            observer.observe(el);
        });
    }, []);

    return (
        <div className="flex flex-col min-h-screen font-inter text-gray-900 bg-gray-100">
            {/* Navigation */}
            <nav className="sticky top-0 z-50 bg-white shadow-xl p-4 md:p-6 lg:p-8">
                <div className="container mx-auto flex justify-between items-center">
                    <a href="/" className="flex items-center space-x-2">
                        <div className="h-8 w-8 bg-teal-600 rounded-full flex items-center justify-center font-bold text-white text-lg shadow-md animate-pulse-slow">
                            H&S
                        </div>
                        <span className="text-xl md:text-2xl font-extrabold text-gray-800">
                            ProSafe Solutions
                        </span>
                    </a>

                    <div className="hidden md:flex space-x-8 lg:space-x-12">
                        <a
                            href="/"
                            className="text-teal-600 font-bold border-b-2 border-teal-600 pb-1"
                        >
                            Home
                        </a>
                        <a
                            href="/risk-zone"
                            className="text-gray-600 hover:text-teal-600 transition font-medium hover:border-b-2 hover:border-teal-400 pb-1"
                        >
                            Risk Zone
                        </a>
                        <a
                            href="/training"
                            className="text-gray-600 hover:text-teal-600 transition font-medium hover:border-b-2 hover:border-teal-400 pb-1"
                        >
                            Training
                        </a>
                        <a
                            href="/exam"
                            className="text-gray-600 hover:text-teal-600 transition font-medium hover:border-b-2 hover:border-teal-400 pb-1"
                        >
                            Exam
                        </a>
                    </div>

                    <button
                        id="menu-toggle"
                        className="md:hidden text-gray-600 focus:outline-none p-2 rounded-lg hover:bg-gray-100 transition"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 6h16M4 12h16m-7 6h7"
                            />
                        </svg>
                    </button>
                </div>

                <div
                    id="mobile-menu"
                    className="md:hidden mt-4 hidden bg-gray-50 rounded-lg shadow-inner p-2"
                >
                    <div className="flex flex-col space-y-1">
                        <a
                            href="/"
                            className="block py-2 px-4 rounded-md text-gray-700 hover:bg-teal-100 hover:text-teal-700 font-semibold transition"
                        >
                            Home
                        </a>
                        <a
                            href="/risk-zone"
                            className="block py-2 px-4 rounded-md text-gray-700 hover:bg-teal-100 hover:text-teal-700 transition"
                        >
                            Risk Zone
                        </a>
                        <a
                            href="/training"
                            className="block py-2 px-4 rounded-md text-gray-700 hover:bg-teal-100 hover:text-teal-700 transition"
                        >
                            Training
                        </a>
                        <a
                            href="/exam"
                            className="block py-2 px-4 rounded-md text-gray-700 hover:bg-teal-100 hover:text-teal-700 transition"
                        >
                            Exam
                        </a>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section
                id="home-hero"
                className="relative overflow-hidden text-white hero-height"
            >
                <div className="slider-container h-full w-full">
                    {[
                        {
                            src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
                            alt: "Engineering Team Collaboration",
                            fallback:
                                "https://placehold.co/1740x600/1C273D/FFFFFF?text=Engineering+Collaboration",
                        },
                        {
                            src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40",
                            alt: "Safety Analysis",
                            fallback:
                                "https://placehold.co/1740x600/1C273D/FFFFFF?text=Safety+Analysis",
                        },
                        {
                            src: "https://images.unsplash.com/photo-1552664730-d307ca884978",
                            alt: "Safety Training Session",
                            fallback:
                                "https://placehold.co/1740x600/1C273D/FFFFFF?text=Safety+Training",
                        },
                    ].map((item, index) => (
                        <div
                            key={index}
                            className={`slider-item ${index === 0 ? "active" : ""} h-full w-full`}
                        >
                            <img
                                src={`${item.src}?auto=format&fit=crop&w=1740&q=80`}
                                alt={item.alt}
                                onError={(e) =>
                                    ((e.target as HTMLImageElement).src = item.fallback)
                                }
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                        </div>
                    ))}
                </div>

                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

                <div className="container mx-auto relative z-10 flex flex-col justify-center h-full px-6 lg:px-12">
                    <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold leading-tight mb-4 tracking-tight">
                        Engineering a <span className="text-teal-400">Safer Tomorrow</span>.
                    </h1>
                    <p className="text-lg md:text-xl lg:text-2xl mb-10 max-w-4xl text-gray-100 font-light">
                        World-class Health & Safety engineering solutions, from rigorous risk
                        assessment to comprehensive training and professional certification.
                    </p>
                    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                        <a
                            href="/training"
                            className="bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 px-8 rounded-xl text-lg transition shadow-2xl shadow-teal-500/50 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-teal-400 focus:ring-offset-2"
                        >
                            Explore Training
                        </a>
                        <a
                            href="/risk-zone"
                            className="bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white font-bold py-3 px-8 rounded-xl text-lg transition hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white focus:ring-offset-2"
                        >
                            View Risk Zones
                        </a>
                    </div>
                </div>
            </section>

            {/* Meet Engineer */}
            <section
                id="engineer-section"
                className="py-16 md:py-24 bg-white scroll-animate-hidden"
            >
                <div className="container mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center gap-12">
                    <div className="w-full md:w-1/3 transform hover:scale-[1.02] transition rounded-lg overflow-hidden shadow-2xl">
                        <img
                            src="https://placehold.co/400x500/319795/FFFFFF?text=Md.+Arovin+Al+Nayem&font=inter"
                            alt="Md. Arovin Al Nayem - Lead Engineer"
                            className="object-cover w-full h-full"
                        />
                    </div>
                    <div className="w-full md:w-2/3">
                        <span className="text-teal-600 font-extrabold uppercase tracking-widest text-sm">
                            Meet Your Lead Engineer
                        </span>
                        <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mt-2 mb-6 leading-snug">
                            Md. Arovin Al Nayem
                        </h2>
                        <p className="text-xl text-gray-700 mb-6 border-l-4 border-teal-500 pl-4 italic">
                            "As a dedicated Health and Safety Engineer, my mission is to
                            integrate seamless safety protocols into complex operational
                            frameworks."
                        </p>
                        <p className="text-gray-600 mb-8">
                            With over a decade of hands-on experience in high-risk industries,
                            I bring a practical, engineering-first approach to every project.
                        </p>
                        <a
                            href="/exam"
                            className="bg-gray-800 hover:bg-teal-700 text-white font-semibold py-3 px-8 rounded-lg transition shadow-xl hover:shadow-2xl hover:scale-[1.03]"
                        >
                            Get Certified Today
                        </a>
                    </div>
                </div>
            </section>

            {/* Services */}
            <section id="services-section" className="py-16 md:py-24 bg-gray-100">
                <div className="container mx-auto px-6 lg:px-12 text-center">
                    <div id="services-header" className="scroll-animate-hidden mb-16">
                        <h2 className="text-3xl lg:text-5xl font-bold text-gray-800 mb-4">
                            Our Core <span className="text-teal-600">Services</span>
                        </h2>
                        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                            We provide a full spectrum of H&S engineering services to cover
                            every aspect of your operation with uncompromising precision.
                        </p>
                    </div>

                    <div
                        id="service-cards-container"
                        className="grid grid-cols-1 md:grid-cols-3 gap-10"
                    >
                        {[
                            {
                                title: "Risk Assessment",
                                icon: (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                ),
                                text: "Comprehensive site audits, HAZOP studies, and quantitative risk analysis to identify and prioritize hazards effectively.",
                            },
                            {
                                title: "Safety Engineering",
                                icon: (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.977l-.11.11a6 6 0 00-3.86.977l-2.387.477a2 2 0 00-1.022.547m3.228 4.014a2 2 0 01-1.022.547l-2.387.477a6 6 0 01-3.86-.977l-.11-.11a6 6 0 01-3.86-.977l-2.387-.477a2 2 0 01-1.022-.547m0 0a2 2 0 013.228 0l1.987 1.987a2 2 0 010 3.228l-1.987 1.987a2 2 0 01-3.228 0l-1.987-1.987a2 2 0 010-3.228l1.987-1.987zM18 11a2 2 0 00-2-2h-2a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2z"
                                    />
                                ),
                                text: "Design and implementation of safety systems, including machine guarding, ergonomic solutions, and advanced fire protection.",
                            },
                            {
                                title: "Training & Certification",
                                icon: (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                                    />
                                ),
                                text: "Bespoke training modules and professional certification exams to empower your workforce and ensure regulatory compliance.",
                            },
                        ].map((service, index) => (
                            <div
                                key={service.title}
                                className={`bg-white p-10 rounded-2xl shadow-xl hover-lift scroll-animate-hidden delay-${(index + 1) * 100
                                    }`}
                            >
                                <div className="h-16 w-16 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-8 w-8"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                    >
                                        {service.icon}
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                                    {service.title}
                                </h3>
                                <p className="text-gray-700">{service.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-gray-400 py-12 px-6 lg:px-12 mt-auto shadow-inner shadow-gray-700">
                <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-white text-xl font-bold mb-4 border-b border-teal-600 inline-block pb-1">
                            ProSafe Solutions
                        </h3>
                        <p>
                            Dedicated to building a safer tomorrow through expert engineering
                            and comprehensive training services.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-white text-lg font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            {["Home", "Risk Zone", "Training", "Exam"].map((link) => (
                                <li key={link}>
                                    <a
                                        href={`/${link.toLowerCase().replace(" ", "-")}`}
                                        className="hover:text-teal-400 transition"
                                    >
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-white text-lg font-semibold mb-4">Contact Us</h3>
                        <address className="space-y-2 not-italic">
                            <p>
                                123 Safety Drive, Suite 456
                                <br />
                                Global City, PC 78901
                            </p>
                            <p>
                                Email:{" "}
                                <a
                                    href="mailto:info@prosafe.com"
                                    className="hover:text-teal-400 transition"
                                >
                                    info@prosafe.com
                                </a>
                            </p>
                            <p>
                                Phone:{" "}
                                <a
                                    href="tel:+1234567890"
                                    className="hover:text-teal-400 transition"
                                >
                                    (123) 456-7890
                                </a>
                            </p>
                        </address>
                    </div>
                </div>
                <div className="mt-8 text-center text-gray-500 border-t border-gray-700 pt-6">
                    &copy; 2025 ProSafe Solutions. All Rights Reserved.
                </div>
            </footer>
        </div>
    );
}