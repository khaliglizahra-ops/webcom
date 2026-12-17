import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { langFromPath } from './lang';

// Comprehensive translations for WebCom Agency
const resources = {
    en: {
        translation: {
            nav: {
                home: "Home",
                work: "Our Work",
                services: "Services",
                process: "How We Work",
                blog: "Blog",
                about: "About",
                contact: "Contact",
                bookCall: "Get a Quote"
            },
            meta: {
                workTitle: "Our Work | WebCom, Ankara",
                workDesc: "Websites and online stores we have designed and built for businesses, most of them based in Ankara.",
                homeTitle: "Websites, Online Stores & SEO for Businesses | WebCom",
                homeDesc: "WebCom designs websites and online stores, improves visibility on Google and manages advertising for businesses, with ongoing support after launch.",
                aboutTitle: "About WebCom | Web Studio in Ankara",
                aboutDesc: "A web studio in Ankara. We start by understanding how your business operates, then design a website or online store around it.",
                servicesTitle: "Services | WebCom",
                servicesDesc: "Websites, online stores, Google and Maps listings, ad management, brand identity and automation tools. Every project is priced on its scope.",
                processTitle: "How We Work | WebCom",
                processDesc: "How a WebCom project runs, from the initial consultation through launch and ongoing support.",
                blogTitle: "The WebCom Blog | Satirical Tech Insights",
                blogDesc: "Thought-leadership for founders who mistake confidence for competence.",
                contactTitle: "Contact | WebCom",
                contactDesc: "Tell us briefly about your project and we will respond within one working day with a clear written quote.",
                strategyTitle: "Get a Free Quote | WebCom",
                strategyDesc: "A free, no-obligation consultation about your website, Google visibility or online store."
            },
            processPage: {
                titlePart1: "How we ",
                titleHighlight: "work.",
                subtitle: "Four clearly defined stages. At each one, you know what we are working on and what it costs.",
                step1Num: "Step 01",
                step1Title: "Discovery",
                step1Desc: "We meet at your premises or speak by phone. Once we understand your current position, your customers and what you expect from your website, we send you a written quote.",
                step2Num: "Step 02",
                step2Title: "Design and build",
                step2Desc: "We design your website from scratch for your business, without purchased templates. We review each draft with you and incorporate your feedback.",
                step3Num: "Step 03",
                step3Title: "Testing and quality control",
                step3Desc: "We check every page on phones, tablets and desktops, test all forms and payments, and optimise loading speed.",
                step4Num: "Step 04",
                step4Title: "Launch and support",
                step4Desc: "We launch your website and complete your Google Business Profile. After launch, we remain available for updates, fixes and new pages."
            },
            blogPage: {
                titlePart1: 'Corporate ',
                titleHighlight: 'Buzzword Bingo.',
                subtitle: 'Thought-leadership content for founders who mistake confidence for competence.',
                readMore: 'Read Article',
                posts: {
                    p1Cat: 'Strategy',
                    p1Title: 'Re-branding as an AI Company Without Changing Any Code',
                    p1Desc: 'A step-by-step guide to adding ".ai" to your domain name and securing a $10M seed round for your basic CRUD app.',
                    p2Cat: 'Engineering',
                    p2Title: 'The 100-Hour Workweek: How to Flex Your Burnout on LinkedIn',
                    p2Desc: 'Sleeping is for the weak. How bragging about neglecting your personal life actually increases your startup\'s valuation.',
                    p3Cat: 'Insights',
                    p3Title: 'Agile Scrums for Ordering Pizza',
                    p3Desc: 'Why your dev team needs a 3-week design sprint just to decide between pepperoni and margherita.',
                    p4Cat: 'Architecture',
                    p4Title: 'The Microservices Trap: Splitting a Monolith into 50 Pieces of Trash',
                    p4Desc: 'Discover the joy of turning one easily fixable bug into a distributed network failure across 8 time zones.',
                    p5Cat: 'Marketing',
                    p5Title: 'Why Your Landing Page Needs More Vague Verbs',
                    p5Desc: '"Empower," "Synergize," "Unleash." How saying absolutely nothing can boost your perceived market value by 400%.',
                    p6Cat: 'Culture',
                    p6Title: 'Gamifying the Employee Layoff Process',
                    p6Desc: 'A visionary approach to HR: How we used a battle-royale style leadership leaderboard to determine our Q3 workforce reductions.',
                    p7Cat: 'Retention',
                    p7Title: 'Ghosting as a Customer Success Strategy',
                    p7Desc: 'Learn why completely ignoring user complaints makes them respect your software more.',
                    p8Cat: 'Startups',
                    p8Title: 'The Pivot: When You Realize Nobody Wants Your Product',
                    p8Desc: 'How to gracefully transition your failed B2C crypto-walnut delivery app into a B2B AI enterprise solution.',
                    p9Cat: 'Branding',
                    p9Title: 'Why You Absolutely Shouldn\'t Have a Website',
                    p9Desc: 'Discover the noble art of completely erasing your digital footprint so your competitors can finally get the customers they deserve.'
                },
                articles: {
                    p1p1: 'If there\'s anything modern software development has taught us, it\'s that actual innovation is hard, but buying a new domain name is incredibly easy. Why build a complex neural network when you can just append "AI-driven" to your existing marketing copy?',
                    p1p2: 'Think about it. Investors don\'t actually read source code. If your landing page has a dark mode and a glowing purple orb animation, you are scientifically an AI company.',
                    p1h1: 'The "If/Else" Learning Algorithm',
                    p1p3: 'Our proprietary research indicates that compiling 50 nested "if/else" statements qualifies as "machine learning" as long as you refuse to explain how it works. When asked, just mutter something about "LLM context windows" and slowly back out of the room.',
                    p1p4: 'In conclusion, stop writing actual software and start writing press releases about your proprietary algorithmic synergy. VCs literally cannot tell the difference.',

                    p2p1: 'Have you ever slept for 8 hours and felt an overwhelming sense of guilt because you weren\'t "hustling"? Welcome to modern entrepreneurship, where sleep deprivation is a badge of honor and therapy is just an un-optimized time block.',
                    p2p2: 'To begin your thought-leadership journey, you\'ll need to take a selfie looking vaguely exhausted but determined in an empty WeWork at 3 AM. Bonus points if there is an empty Red Bull can strategically placed in the background.',
                    p2h1: 'The Art of the Humble-Brag',
                    p2p3: '"Some people ask me how I manage to run three startups, angel invest, and train for an Ironman," you will write, completely ignoring the fact that your flagship product crashes on signup. The key is to emphasize that you take cold showers and read Meditations by Marcus Aurelius.',
                    p2p4: 'Remember: If it doesn\'t make your college friends mute you on social media, you aren\'t grinding hard enough.',

                    p3p1: 'No process is too simple that it can\'t be violently over-engineered by a middle manager who just read a book on the flight back from a conference. Take lunch, for example.',
                    p3p2: 'Instead of asking the team what they want to eat, we implement a robust, cross-functional Jira board. Every topping is a ticket. Every slice is an epic. We estimate pizza velocity in story points.',
                    p3h1: 'The Minimum Viable Pepperoni',
                    p3p3: 'By utilizing a two-week sprint methodology, we ensure that by the time the pizza arrives, it is not only cold, but perfectly aligned with our Q3 OKRs. The retrospective meeting on why the crust was burnt will take three hours.',
                    p3p4: 'Ultimately, the goal isn\'t to eat pizza. The goal is to document the ideation phase of the pizza consumption journey.',

                    p4p1: 'Is your single codebase too easy to maintain? Does a junior developer actually understand how data flows through your app? That is a massive red flag. You need microservices, and you need them yesterday.',
                    p4p2: 'By breaking your application into 50 identical micro-containers, you ensure that simple debugging requires an advanced degree in networking topology and blind luck.',
                    p4h1: 'Distributed Failure Dynamics',
                    p4p3: 'The true beauty of microservices is that when one fails, the error message gives you absolutely no context about which of the other 49 services actually caused it. This creates job security for dev-ops.',
                    p4p4: 'Your goal is a service mesh so complex that even AWS support hangs up on you.',

                    p5p1: 'If a potential customer lands on your website and immediately understands what your company actually builds, your marketing team has catastrophically failed.',
                    p5p2: 'We recommend replacing all concrete nouns with abstract concepts. Never say "We sell project management software." Say: "We architect next-generation synergy paradigms that empower asynchronous workflows."',
                    p5h1: 'The Power of Nothingness',
                    p5p3: 'The less the user understands, the more they will assume you are doing something incredibly advanced and expensive. Vague verbs like "activate," "elevate," and "catalyze" are the duct tape of enterprise sales.',
                    p5p4: 'If you can make the CEO read your hero text and say "Wow, I have no idea what this is but we need it," you\'ve won the market.',

                    p6p1: 'Layoffs are traditionally sad, tense events. But in the spirit of Web3 and the creator economy, why not make them engaging? We introduced gamification to our Q3 restructuring.',
                    p6p2: 'Employees were given a digital "health bar" tied to their commit history and slack response times. The bottom 10% entered the "Gulag Phase," where they had to present a slide deck on why they deserved to stay.',
                    p6h1: 'Leaderboard Driven HR',
                    p6p3: 'By displaying a live, scrolling leaderboard of employee "Survival Scores" on the office TVs, we increased productivity by 600% out of sheer, primal terror.',
                    p6p4: 'In the end, it\'s not just about cutting costs; it\'s about creating a memorable employee exit-journey.',

                    p7p1: 'The traditional "Customer Success" model is broken. When a user reports a bug, conventional wisdom suggests you should reply quickly and resolve the issue. We have discovered that this only makes them needy and entitled.',
                    p7p2: 'Instead, we implemented "Strategic Ghosting." When a high-tier enterprise client submits a critical outage ticket, our support automation instantly archives it and marks the sender\'s domain as "low priority."',
                    p7h1: 'The Psychology of Unavailability',
                    p7p3: 'Think about dating: the person who replies immediately is desperate. The person who calls you back three weeks later is high-value. By completely ignoring our users, they begin to assume our software is simply too advanced for them to comprehend.',
                    p7p4: 'When we finally do respond 45 days later with a generic link to our FAQ page, their gratitude is immeasurable.',

                    p8p1: 'You spent 18 months and $4 million building a decentralized marketplace for artisanal crypto-walnuts. The launch came. Nobody downloaded it. Now what?',
                    p8p2: 'You pivot. But you don\'t pivot the product. You just pivot the landing page. The codebase stays exactly the same, but the marketing transforms it into an "Enterprise B2B AI Supply-Chain Logistics Engine."',
                    p8h1: 'The Art of the Hard Pivot',
                    p8p3: 'It doesn\'t matter that the backend is literally just a smart contract written by a teenager. You are now an AI company. Add a dark-mode theme, put "Predictive Models" in the nav bar, and raise the price by 5000%.',
                    p8p4: 'Startups don\'t fail because the product is bad. They fail because they didn\'t lie confidently enough on their Series A deck.',

                    p9p1: 'Everyone has a website these days. It\'s exhausting. Do you know what happens when a potential client searches for your company and actually finds a well-designed landing page? They might contact you. They might even try to buy your services. Who needs that kind of pressure?',
                    p9p2: 'By refusing to have a website, you achieve the ultimate act of corporate philanthropy. When a warm lead frantically Googles your name, finds absolutely nothing, and immediately gives up in frustration, where do they go? Straight to your competitors. You are literally keeping the local economy afloat.',
                    p9h1: 'Becoming the Industry\'s Favorite Loser',
                    p9p3: 'Think of the goodwill you\'ll generate! Your rival agencies will host annual galas in your honor. "To our greatest asset," they\'ll toast, "the company that refuses to buy a $10 domain name." It\'s a brilliant strategy for building fierce B2B loyalty, just not from your own clients.',
                    p9p4: 'In conclusion, a website is just a desperate plea for attention. Maintain your dignity, delete your server, and enjoy the profound peace of an empty inbox while your competitors struggle with the horrific burden of increasing revenue.'
                }
            },
            work: {
                arcSub: "From a pet shop to a tattoo studio, and from a pizza restaurant to an electrical contractor, these websites serve very different businesses. Every project is live, and each one can be opened and viewed.",
                arcAccent: "real businesses",
                arcTitle: "Websites built for real businesses.",
                reelPlay: "Play showreel",
                reelPause: "Pause showreel",
                reelLabel: "Showreel",
                count_other: "{{count}} projects",
                count_one: "{{count}} project",
                accent: "work",
                headline: "Selected work",
                allLink: "View all work",
                pageTitle: "Our work",
                pageSubtitle: "Each project began with a clear understanding of the business and its customers. Select a project to open the live site.",
                visit: "Visit site",
                demo: "Demo",
                items: {
                    petshop6: {
                        type: "Pet shop",
                        place: "Bahçelievler, Ankara",
                        desc: "Online store for cat and dog food. Customers build their basket and confirm the order via WhatsApp, with free delivery within Ankara.",
                        tags: "Online store · WhatsApp orders · Turkish and English"
                    },
                    blackinkart: {
                        type: "Tattoo and piercing studio",
                        place: "Çankaya, Ankara",
                        desc: "Studio website featuring the portfolio, artist profiles, hygiene information, online booking and a 3D tattoo preview.",
                        tags: "Website · Booking · 3D preview"
                    },
                    piercingland: {
                        type: "Piercing store",
                        place: "Bahçelievler, Ankara",
                        desc: "Online store shipping across Türkiye, with product categories, ready-made sets, material guides and a virtual try-on page.",
                        tags: "Online store · Try-on · Turkish and English"
                    },
                    balkabagi: {
                        type: "Cold-pressed juice shop",
                        place: "Bahçelievler, Ankara",
                        desc: "A bright, clean website featuring the menu, the shop’s story, directions and a call button.",
                        tags: "Website · Menu · Directions"
                    },
                    bagizza: {
                        type: "Baguette pizza restaurant",
                        place: "Türkiye",
                        desc: "Brand website featuring the menu, campaigns, branches and franchise information, with a direct order button.",
                        tags: "Website · Menu · Franchise"
                    },
                    zet: {
                        type: "Electrical contractor",
                        place: "Lüleburgaz",
                        desc: "Corporate website for an industrial electrical contractor, covering services, references, projects and quote requests.",
                        tags: "Company website · Quote form"
                    },
                    nukleon: {
                        type: "Lab equipment manufacturer",
                        place: "İvedik OSB, Ankara",
                        desc: "Product catalogue with 360° 3D product views, filtering and comparison. Built as a demonstration; ordering is disabled.",
                        tags: "Catalogue · 3D product view"
                    }
                }
            },
            marquee: {
                label: "Businesses we have worked with",
            },
            manifesto: {
                badge: "Why WebCom",
                text: "When customers look up your business, the first thing they usually see is your website on a phone. If the menu does not open or the phone number is hard to find, they move on to a competitor. We focus on getting those first few seconds right: a website that loads quickly, states clearly what you offer and lets customers call you with a single tap.",
            },
            cards: {
                menu: "Menu · Prices · Contact",
                search: "bakery near me",
                pin: "Your shop",
                order: "New order",
                paid: "Paid",
            },
            tech: {
                index: "Project index",
                reach: "On Google, Maps and every phone",
                next: "Next project",
                preparing: "Preparing system",
                online: "System online",
                local: "Time",
                c1Label: "Web design",
                c1Text: "A website that loads fast and",
                c1Accent: "works on every phone.",
                c2Label: "Online store",
                c2Text: "An online store that accepts orders",
                c2Accent: "around the clock.",
                c3Label: "Google & Maps",
                c3Text: "Be found by customers",
                c3Accent: "searching nearby.",
                c4Label: "Ads",
                c4Text: "Ad campaigns with clear reporting on",
                c4Accent: "every lira spent.",
                projects_one: "{{count}} live project",
                projects_other: "{{count}} live projects",
                studio: "Web · E-commerce · Search",
                latest: "Latest project",
                scroll: "Scroll",
            },
            hero: {
                after: "for your business.",
                words: "Websites|Online stores|Google visibility|Ad campaigns",
                before: "",
                photoCaption: "Built for local businesses.",
                accent: "online stores",
                eyebrow: "Web studio in Ankara",
                recentLabel: "Recent work:",
                headline: "Websites and online stores for your business.",
                subheadline: "We design websites and online stores from scratch and help your business get found on Google. After launch, our team remains available on WhatsApp.",
                primaryCta: "Get a Free Quote",
                secondaryCta: "See Our Work"
            },
            problem: {
                headline1: "Most businesses already have a website. ",
                headlineHighlight: "Few of them bring in customers.",
                title1: "Difficult to find",
                desc1: "Customers search for \"near me\" and your business does not appear on Google or Maps, or the listing is out of date.",
                title2: "Difficult to use on mobile",
                desc2: "Most visitors arrive on a phone. If the menu, prices or phone number are hard to find, they leave.",
                title3: "No online ordering or booking",
                desc3: "Customers expect to order, book or send a message through your website. If they cannot, they contact a competitor.",
                inlineCta: "Request a review of your site"
            },
            servicesMenu: {
                accent: "from one team",
                headline: "Websites, online stores, Google and advertising from one team.",
                allLink: "All services",
                s1: "Websites",
                d1: "A website that performs well on every phone and shows immediately what you offer, where you are and how to reach you.",
                s2: "Google & Maps",
                d2: "We set up your Google Business Profile alongside your website so that customers searching nearby can find you.",
                s3: "Ad Management",
                d3: "We manage your Google, Instagram and Facebook ads within your budget and provide clear monthly reports on the results.",
                s4: "Logo & Brand Identity",
                d4: "A logo, colour palette and typography applied consistently across your signage, menu, social media and business cards.",
                s5: "Online Stores",
                d5: "We set up card payments, stock tracking and delivery options so that you can focus on fulfilling orders.",
                s6: "Automation",
                d6: "Online booking, WhatsApp order forms and automated invoicing: practical tools that reduce repetitive day-to-day work.",
                learnMore: "View details"
            },
            glitch: {
                title: 'We Build Good Websites for You',
                desc: 'We are a synergy-driven agency leveraging blockchain SEO to maximize your ROI paradigm.',
                btn1: 'Get Started Today',
                btn2: 'Learn More',
                disclaimer: 'What you are about to see is purely for marketing purposes. No access is granted to your device and no harm is done.',
                okBtn: 'OK',
                terminal: {
                    line1: '> INITIATING SECURITY OVERRIDE...',
                    line2: '> GENERIC_TEMPLATE_DETECTED.',
                    line3: '> STATUS: UNACCEPTABLE.',
                    line4: '> INITIATING_WEBCOM_SYSTEM_PURGE...',
                }
            },
            difference: {
                title: "That was the joke.",
                desc: "Many websites still look like that first screen. Ours do not. We invite you to explore the site.",
                btn: "Continue to the site",
                ps: "(P.S. No, we didn't hack your computer.)"
            },
            servicesPage: {
                title: "Our services",
                subtitle: "Each project is priced according to its scope. Tell us what you need and we will send you a written quote.",
                btn: "Get a Quote",
                s1: {
                    title: "Websites",
                    desc: "A website that performs well on every phone and shows immediately what you offer, where you are and how to reach you.",
                    f1: "Mobile-first design",
                    f2: "Turkish and English versions",
                    f3: "Call, map and WhatsApp buttons",
                    btn: "Details",
                    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800"
                },
                s2: {
                    title: "Google & Maps",
                    desc: "We set up your Google Business Profile alongside your website so that customers searching nearby can find you.",
                    f1: "Google Business Profile setup",
                    f2: "Local keyword optimisation",
                    f3: "Site speed and technical SEO",
                    btn: "Details",
                    img: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=800"
                },
                s3: {
                    title: "Ad Management",
                    desc: "We manage your Google, Instagram and Facebook ads within your budget and provide clear monthly reports on the results.",
                    f1: "Google Ads",
                    f2: "Instagram and Facebook ads",
                    f3: "Monthly performance report",
                    btn: "Details",
                    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
                },
                s4: {
                    title: "Logo & Brand Identity",
                    desc: "A logo, colour palette and typography applied consistently across your signage, menu, social media and business cards.",
                    f1: "Logo design",
                    f2: "Colour palette and typography",
                    f3: "Signage, menu and social media templates",
                    btn: "Details",
                    img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800"
                },
                s5: {
                    title: "Online Stores",
                    desc: "We set up card payments, stock tracking and delivery options so that you can focus on fulfilling orders.",
                    f1: "Product catalogue",
                    f2: "Card payments",
                    f3: "Stock and order tracking",
                    btn: "Details",
                    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800"
                },
                s6: {
                    title: "Automation",
                    desc: "Online booking, WhatsApp order forms and automated invoicing: practical tools that reduce repetitive day-to-day work.",
                    f1: "Online booking",
                    f2: "WhatsApp and web form orders",
                    f3: "Easy-to-use admin panel",
                    btn: "Details",
                    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
                }
            },
            process: {
                more: "View the full process",
                s1: "Discovery",
                d1: "We assess what your business needs and send you a written quote.",
                s2: "Design and build",
                d2: "We design your website from scratch and share drafts with you throughout.",
                s3: "Launch",
                d3: "We test thoroughly on phones and computers, launch the site and connect it to Google.",
                s4: "Support",
                d4: "After launch, we remain available for updates, fixes and questions.",
                headline: "Our process"
            },
            trust: {
                q1: "They didn't just build a website; they built a revenue engine. Our lead volume tripled in 3 months.",
                q2: "Strategic, fast, and highly technical. The new platform is lightyears ahead of our old setup.",
                headline: 'What our clients say',
            },
            cta: {
                accent: "what we can do",
                headline: "Find out what we can do for your business.",
                desc: "Tell us about your business in a few lines. We will reply with our recommendations and a cost estimate, with no obligation.",
                primaryBtn: "Get a Free Quote",
                secondaryBtn: "Contact Us"
            },
            xray: {
                titlePart1: "A polished storefront is only half the job.",
                titleHighlight: "The other half is the engineering behind it",
                subtitle: "Drag the slider. The left side shows what your customers see; the right side shows the code that processes their orders and payments.",
                labelCore: "What runs underneath",
                labelSurface: "What customers see",
                node1: "Database",
                node2: "Cache",
                uiTitle: "Headphones",
                uiPrice: "$299.00",
                uiBtn: "Add to Cart",
                uiReviews: "★★★★★ (124 reviews)"
            },
            footer: {
                bigAccent: "yours",
                big: "Let's build yours next.",
                tag: "Websites, online stores, Google visibility and advertising for businesses.",
                links: "Pages",
                legal: "Legal",
                privacy: "Privacy Policy",
                terms: "Terms of Service",
                rights: "All rights reserved."
            },
            about: {
                titlePart1: "A web studio ",
                titleHighlight: "in Ankara.",
                desc: "We design websites and online stores and help businesses get found on Google. Before we design anything, we take the time to understand how your business operates.",
                positioningTitle: "Our approach",
                positioningDesc: "A website does not need to be complicated. It needs to load quickly, work well on mobile, appear on Google and make it easy for customers to call, order or book. That is what we build, and we make sure it remains easy for you to manage.",
                btn: "Get in Touch",
                storyTitle: "Our story",
                storyDesc1: "We repeatedly met businesses that had paid for an attractive website yet gained no customers from it. The site could not be found on Google, customers could not call from it on a phone, and it could not take orders.",
                storyDesc2: "We founded WebCom to bring website design, Google visibility, advertising and ongoing support together under one roof. We work directly with business owners and decision-makers, by phone or WhatsApp.",
                valuesTitle: "Our principles",
                value1Title: "Clear communication",
                value1Desc: "We avoid technical jargon. You always know what we are doing and why.",
                value2Title: "Transparent pricing",
                value2Desc: "Every project is quoted in writing before work begins, so there are no unexpected invoices.",
                value3Title: "Support after launch",
                value3Desc: "Once your website is live, you can contact us for changes, fixes or questions."
            },
            contact: {
                title: "Let's discuss your project.",
                desc: "Whether you need a new website, an online store or support with Google and advertising, tell us briefly what you need and we will respond within one working day.",
                formTitle: "Send us a message",
                fields: {
                    fname: "First name",
                    lname: "Last name",
                    email: "Email",
                    company: "Business name",
                    project: "Tell us about your project",
                    projectPlaceholder: "For example: we would like a website with our menu where customers can order via WhatsApp."
                },
                btn: "Send Message",
                sending: "Sending...",
                sent: "Thank you, your message has been received. We will be in touch shortly.",
                error: "Your message could not be sent. Please try again or email us directly.",
                infoTitle: "Contact details",
                emailTitle: "Email",
                officeTitle: "Location",
                officeDesc: "Ankara, Türkiye",
                callTitle: "Free initial consultation",
                callDesc: "Schedule a 30-minute call at a time that suits you.",
                callBtn: "Book a Call"
            },
            common: {
                back: "Back",
                backHome: "Back to Home",
            },
            strategy: {
                title: "Request a free quote",
                subtitle: "Tell us briefly about your business. We will call you, review your current position with you and send you a written quote.",
                successTitle: "Thank you. We have received your request.",
                successDesc: "Within one working day, we will call or email you to arrange a time to talk.",
                noRisk: "Free, with no obligation.",
                titlePart1: "A free 30-minute consultation ",
                titleHighlight: "about your business.",
                desc: "We review your current website and Google visibility, explain what we would change and why, and send you a written quote.",
                b1: "A brief review of your current website",
                b2: "Your visibility on Google and Maps",
                b3: "A written quote for the work",
                formTitle: "Book your consultation",
                fields: {
                    fname: "First name",
                    lname: "Last name",
                    email: "Email",
                    company: "Business name",
                    goals: "How can we help?",
                    goalsPlaceholder: "Tell us briefly about your business and what you would like to improve…"
                },
                btn: "Request a Quote",
                sending: "Sending...",
                error: "The form could not be submitted. Please try again.",
                privacy: "We use your details solely to respond to this request.",
                fields_placeholder: {
                    fname: "John",
                    lname: "Doe",
                    email: "john@yourshop.com",
                    company: "Your Shop",
                    project: "Tell us about your business and what you would like to improve..."
                }
            }
        }
    },
    tr: {
        translation: {
            nav: {
                home: "Ana Sayfa",
                work: "İşlerimiz",
                services: "Hizmetler",
                process: "Nasıl Çalışıyoruz",
                blog: "Blog",
                about: "Hakkımızda",
                contact: "İletişim",
                bookCall: "Teklif Alın"
            },
            meta: {
                workTitle: "İşlerimiz | WebCom, Ankara",
                workDesc: "Ankara başta olmak üzere farklı sektörlerdeki işletmeler için tasarladığımız web siteleri ve online mağazalar.",
                homeTitle: "Web Tasarım, Online Mağaza ve SEO | WebCom",
                homeDesc: "Ankara'da web tasarım ve online mağaza. Sitenizi tasarlıyor, Google görünürlüğünüzü ve reklamlarınızı yönetiyor, yayından sonra da destek veriyoruz.",
                aboutTitle: "Hakkımızda | WebCom",
                aboutDesc: "Ankara merkezli bir web tasarım stüdyosuyuz. Her projeye işletmenizi tanıyarak başlıyor, sitenizi sıfırdan tasarlıyoruz.",
                servicesTitle: "Hizmetlerimiz | WebCom",
                servicesDesc: "Web sitesi, online mağaza, Google ve Haritalar görünürlüğü, reklam yönetimi, kurumsal kimlik ve otomasyon.",
                processTitle: "Çalışma Sürecimiz | WebCom",
                processDesc: "Web sitesi projelerini dört adımda yürütüyoruz: keşif, tasarım, test ve yayın. Yayından sonraki güncellemeleri de biz üstleniyoruz.",
                blogTitle: "WebCom Blog | Teknoloji Dünyasına Mizahi Bir Bakış",
                blogDesc: "Girişim ve teknoloji dünyasının klişelerini mizahi bir dille ele aldığımız yazılar.",
                contactTitle: "İletişim | WebCom",
                contactDesc: "Projenizi kısaca anlatın. Bir iş günü içinde yazılı teklifimizi size iletelim.",
                strategyTitle: "Ücretsiz Teklif Alın | WebCom",
                strategyDesc: "Web siteniz, Google görünürlüğünüz veya online mağazanız için ücretsiz ve taahhütsüz bir ön görüşme."
            },
            processPage: {
                titlePart1: "Çalışma ",
                titleHighlight: "sürecimiz.",
                subtitle: "Süreç dört adımdan oluşur. Her adımın kapsamını ve maliyetini işe başlamadan önce sizinle paylaşırız.",
                step1Num: "Adım 01",
                step1Title: "Tanışma ve keşif",
                step1Desc: "İşletmenizi yerinde ziyaret ediyor ya da telefonda görüşüyoruz. Önce müşteri kitlenizi ve siteden beklentilerinizi dinliyor, ardından yazılı teklifimizi iletiyoruz.",
                step2Num: "Adım 02",
                step2Title: "Tasarım ve geliştirme",
                step2Desc: "Hazır şablon kullanmıyor, her siteyi sıfırdan tasarlıyoruz. Taslakları sizinle paylaşıyor ve geri bildirimleriniz doğrultusunda düzenliyoruz.",
                step3Num: "Adım 03",
                step3Title: "Test",
                step3Desc: "Her sayfayı telefon, tablet ve bilgisayarda ayrı ayrı kontrol ediyoruz. Formları ve ödeme adımlarını test ediyor, yavaş açılan sayfaları yayından önce iyileştiriyoruz.",
                step4Num: "Adım 04",
                step4Title: "Yayın ve destek",
                step4Desc: "Sitenizi yayına alıyor ve Google kaydını tamamlıyoruz. Fiyat güncellemesi, yeni ürün ya da yeni sayfa gibi talepleriniz için WhatsApp üzerinden bize ulaşabilirsiniz."
            },
            blogPage: {
                titlePart1: 'Kurumsal ',
                titleHighlight: 'Laf Salatası.',
                subtitle: 'Sinerji, paradigma ve pivot kelimelerini aynı cümlede kullanarak kendini zeki sanan kurucular için inovatif zırvalar.',
                readMore: 'Makaleyi Oku',
                posts: {
                    p1Cat: 'Strateji',
                    p1Title: 'Tek Satır Kod Yazmadan Nasıl "Yapay Zeka" Şirketi Olunur?',
                    p1Desc: 'Basit bir CRUD uygulamanızın alan adına ".ai" ekleyip nasıl 10 milyon dolar yatırım alabileceğinize dair adım adım rehber.',
                    p2Cat: 'İçgörüler',
                    p2Title: 'Haftada 100 Saat Çalışmak: Tükenmişlik Sendromuyla LinkedIn Şovu',
                    p2Desc: 'Uyumak zayıflar içindir. Kişisel hayatınızı mahvettiğinizle övünmek girişiminizin değerlemesini nasıl artırır?',
                    p3Cat: 'Mühendislik',
                    p3Title: 'Pizza Siparişi İçin Çevik (Agile) Sprintler',
                    p3Desc: 'Geliştirici ekibinizin sosisli ve margarita arasında karar vermek için neden 3 haftalık bir tasarım sprintine ihtiyacı var?',
                    p4Cat: 'Mimari',
                    p4Title: 'Mikroservis Tuzağı: Bir Monoliti 50 Çöp Parçasına Bölmek',
                    p4Desc: 'Kolayca düzeltilebilir tek bir hatayı 8 saat dilimine yayılan dağıtılmış bir ağ arızasına dönüştürmenin neşesini keşfedin.',
                    p5Cat: 'Pazarlama',
                    p5Title: 'Açılış Sayfanızın Neden Daha Fazla Soyut Fiile İhtiyacı Var?',
                    p5Desc: '"Güçlendirin", "Sinerji yaratın", "Serbest bırakın." Hiçbir şey söylemeyerek piyasa değerinizi nasıl %400 artırırsınız.',
                    p6Cat: 'Kültür',
                    p6Title: 'Çalışan İşten Çıkarma Sürecini Oyunlaştırmak',
                    p6Desc: 'İnsan Kaynaklarına vizyoner bir yaklaşım: 3. çeyrekteki iş gücü azaltımlarımızı belirlemek için Battle-Royale tarzı bir liderlik tablosunu nasıl kullandık?',
                    p7Cat: 'Elde Tutma',
                    p7Title: 'Bir Müşteri Başarısı Stratejisi Olarak Görmezden Gelmek (Ghosting)',
                    p7Desc: 'Kullanıcı şikayetlerini tamamen görmezden gelmenin yazılımınıza nasıl daha fazla saygı duymalarını sağladığını öğrenin.',
                    p8Cat: 'Girişim',
                    p8Title: 'Pivot: Kimsenin Ürününüzü İstemediğini Fark Ettiğiniz O An',
                    p8Desc: 'Başarısız B2C kripto-ceviz teslimat uygulamanızı, B2B Yapay Zeka kurumsal çözümüne zarif bir şekilde nasıl dönüştürürsünüz?',
                    p9Cat: 'Markalaşma',
                    p9Title: 'Neden Bir Web Siteniz Olmamalı?',
                    p9Desc: 'Dijital ayak izinizi tamamen silerek rakiplerinizin nihayet hak ettikleri müşterilere kavuşmasını sağlamanın asil sanatı.'
                },
                articles: {
                    p1p1: 'Modern yazılım geliştirme bize bir şey öğrettiyse o da şudur: Gerçekten inovasyon yapmak çok zordur, ancak yeni bir alan adı satın almak inanılmaz derecede kolaydır. Pazarlama metninize "Yapay Zeka Destekli" yazmak varken neden karmaşık bir sinir ağı kurasınız ki?',
                    p1p2: 'Düşünün. Yatırımcılar aslında kaynak kodunu okumazlar. Açılış sayfanızda karanlık mod ve parlayan mor bir küre animasyonu varsa, bilimsel olarak bir yapay zeka şirketisiniz demektir.',
                    p1h1: '"If/Else" Öğrenme Algoritması',
                    p1p3: 'Kendi özel araştırmamız gösteriyor ki, iç içe geçmiş 50 "if/else" bloğu yazmak, nasıl çalıştığını açıklamayı reddettiğiniz sürece "makine öğrenimi" sayılır. Biri size detay sorarsa, "LLM bağlam pencereleri" hakkında bir şeyler geveleyip yavaşça odadan çıkın.',
                    p1p4: 'Sonuç olarak, gerçek yazılım yazmayı bırakın ve özel algoritmik sinerjiniz hakkında basın bültenleri yazmaya başlayın. Yatırımcılar aradaki farkı kelimenin tam anlamıyla anlayamıyor.',

                    p2p1: 'Hiç 8 saat uyuyup, "hustle culture"a ihanet ettiğiniz için ezici bir suçluluk duygusu hissettiniz mi? Uyku yoksunluğunun bir onur nişanı olduğu ve terapinin sadece optimize edilmemiş bir zaman bloğu sayıldığı modern girişimciliğe hoş geldiniz.',
                    p2p2: 'Kanaat önderliği yolculuğunuza başlamak için gece saat 3\'te boş bir ofiste biraz yorgun ama kararlı görünen bir selfie çekmeniz gerekecek. Arka plana stratejik olarak yerleştirilmiş boş bir enerji içeceği kutusu varsa ekstra puan.',
                    p2h1: 'Mütevazı Övünme Sanatı',
                    p2p3: '"İnsanlar bana üç girişimi nasıl yönettiğimi, melek yatırımcılığı nasıl yaptığımı ve Ironman\'e nasıl hazırlandığımı soruyor," diye yazacaksınız, ana ürününüzün daha kayıt ekranında çöktüğü gerçeğini tamamen görmezden gelerek. Buradaki kilit nokta, soğuk duş aldığınızı ve Marcus Aurelius okuduğunuzu vurgulamaktır.',
                    p2p4: 'Unutmayın: Eğer bu paylaşımlarınız üniversite arkadaşlarınızın sizi sosyal medyada sessize almasına neden olmuyorsa, yeterince çok çalışmıyorsunuz demektir.',

                    p3p1: 'Hiçbir süreç, bir konferanstan dönerken uçakta kitap okuyan bir orta kademe yönetici tarafından şiddetli bir şekilde aşırı mühendisliğe maruz kalamayacak kadar basit değildir. Mesela öğle yemeğini ele alalım.',
                    p3p2: 'Ekibe ne yemek istediklerini sormak yerine, sağlam, çapraz fonksiyonel bir Jira panosu uyguluyoruz. Her malzeme bir iş bileti (ticket). Her dilim bir destan (epic). Pizza hızını hikaye puanlarıyla (story points) tahmin ediyoruz.',
                    p3h1: 'Minimum Uygulanabilir Pepperoni',
                    p3p3: 'İki haftalık bir sprint metodolojisi kullanarak, pizzanın geldiğinde sadece soğuk olmasını değil, aynı zamanda 3. çeyrek OKR\'larımızla mükemmel bir şekilde uyumlu olmasını sağlıyoruz. Kenarların neden yandığına dair geriye dönük (retrospective) toplantı tam üç saat sürecek.',
                    p3p4: 'Sonuç olarak, amaç pizza yemek değil. Amaç, pizza tüketim yolculuğunun fikir aşamasını belgelendirmektir.',

                    p4p1: 'Tek parçalı kod tabanınızın bakımı çok mu kolay? Junior bir geliştirici uygulamanızda verinin nasıl aktığını gerçekten anlayabiliyor mu? Bu devasa bir red flag\'dir. Sizin mikroservislere ihtiyacınız var ve bunlara dünden ihtiyacınız var.',
                    p4p2: 'Uygulamanızı 50 tane birbirinin aynısı mikro konteynere bölerek, basit bir hata ayıklamanın bile ağ topolojisi alanında ileri derece bilgi ve kör tesadüf gerektirmesini sağlarsınız.',
                    p4h1: 'Dağıtılmış Hata Dinamikleri',
                    p4p3: 'Mikroservislerin asıl güzelliği, biri çöktüğünde alınan hata mesajının, ona diğer 49 servisten hangisinin sebep olduğu konusunda size kesinlikle hiçbir bağlam sunmamasıdır. Bu, Dev-Ops için iş güvencesi yaratır.',
                    p4p4: 'Amacınız, AWS destek hattının bile telefonu yüzünüze kapatacağı kadar karmaşık bir hizmet ağı örmektir.',

                    p5p1: 'Potansiyel bir müşteri web sitenize girip de şirketinizin aslında ne yaptığını hemen anlarsa, pazarlama ekibiniz felaket bir şekilde başarısız olmuş demektir.',
                    p5p2: 'Tüm somut isimleri soyut kavramlarla değiştirmenizi şiddetle tavsiye ederiz. Asla "Proje yönetimi yazılımı satıyoruz" demeyin. Bunun yerine şunu kullanın: "Asenkron iş akışlarını güçlendiren yeni nesil sinerji paradigmaları tasarlıyoruz."',
                    p5h1: 'Hiçliğin Gücü',
                    p5p3: 'Kullanıcı ne kadar az anlarsa, inanılmaz derecede gelişmiş ve pahalı bir şey yaptığınızı o kadar çok varsayacaktır. "Harekete geçir", "yükselt" ve "katalize et" gibi soyut fiiller, kurumsal B2B satışlarının koli bandıdır.',
                    p5p4: 'Eğer CEO\'nun kahraman metninizi okuyup "Vay canına, bunun ne olduğu hakkında hiçbir fikrim yok ama kesinlikle almalıyız" demesini sağlayabiliyorsanız, piyasayı ele geçirmişsinizdir.',

                    p6p1: 'İşten çıkarmalar geleneksel olarak üzücü ve gergin olaylardır. Ancak Web3\'ün ve yaratıcı ekonominin ruhuna uygun olarak, onları neden ilgi çekici hale getirmeyelim? Üçüncü çeyrekteki yeniden yapılanmamıza oyunlaştırma getirdik.',
                    p6p2: 'Çalışanlara, github commit geçmişleri ve Slack yanıt sürelerine bağlı dijital bir "sağlık çubuğu" verildi. Sağlık durumu en alttaki %10\'luk kesim, neden şirkette kalmayı hak ettiklerine dair bir slayt sunumu yapmak zorunda oldukları "Arena Aşamasına" geçtiler.',
                    p6h1: 'Liderlik Tablosu Odaklı İK',
                    p6p3: 'Ofis televizyonlarında çalışanların "Hayatta Kalma Puanlarını" gösteren canlı, kayan bir liderlik tablosu yayınlayarak, sırf ilkel bir dehşet duygusuyla üretkenliği %600 artırdık.',
                    p6p4: 'Sonuçta, konu sadece maliyetleri düşürmek değildir; çalışanlar için unutulmaz bir çıkış yolculuğu deneyimi yaratmaktır.',

                    p7p1: 'Geleneksel "Müşteri Başarısı" modeli bozuktur. Bir kullanıcı bir hata bildirdiğinde, genel kanı hızla yanıt vermeniz ve sorunu çözmeniz gerektiğini savunur. Ancak biz, bunun onları sadece daha talepkar ve şımarık yaptığını keşfettik.',
                    p7p2: 'Bunun yerine "Stratejik Görmezden Gelme (Ghosting)" yöntemini uyguladık. Üst düzey kurumsal bir müşteri kritik bir kesinti bileti gönderdiğinde, destek otomasyonumuz bunu anında arşive kaldırır ve gönderenin etki alanını "Düşük Öncelikli" olarak işaretler.',
                    p7h1: 'Ulaşılamazlığın Psikolojisi',
                    p7p3: 'Bunu flört etmek gibi düşünün: Size anında cevap veren kişi çaresizdir. Sizi üç hafta sonra geri arayan kişi ise yüksek değerli ve meşguldür. Kullanıcılarımızı tamamen görmezden gelerek, yazılımımızın onların kavrayamayacağı kadar gelişmiş olduğunu varsaymalarını sağlıyoruz.',
                    p7p4: 'Nihayet 45 gün sonra SSS (Sıkça Sorulan Sorular) sayfamıza yönlendiren jenerik bir bağlantıyla cevap verdiğimizde ise, minnettarlıklarının bir sınırı olmuyor.',

                    p8p1: 'El yapımı kripto-cevizler (crypto-walnut) için merkezi olmayan bir pazar yeri oluşturmak amacıyla 18 ay ve 4 milyon dolar harcadınız. Lansman günü geldi. Kimse uygulamayı indirmedi. Şimdi ne olacak?',
                    p8p2: 'Pivot yaparsınız. Ürünü pivotlamazsınız tabii, sadece açılış sayfasını pivotlarsınız. Kod tabanı tamamen aynı kalır, ancak pazarlama onu bir "Kurumsal B2B Yapay Zeka Tedarik Zinciri Lojistik Motoru"na dönüştürür.',
                    p8h1: 'Sert Pivot Sanatı',
                    p8p3: 'Arka ucun tam anlamıyla bir ergen tarafından yazılmış bir akıllı sözleşme olması hiç önemli değil. Siz artık bir yapay zeka şirketisiniz. Karanlık bir tema ekleyin, gezinme çubuğuna "Tahmine Dayalı Modeller" koyun ve fiyatı %5000 artırın.',
                    p8p4: 'Girişimler ürün kötü olduğu için başarısız olmazlar. Seri A yatırım sunumlarında yeterince özgüvenli yalan söyleyemedikleri için başarısız olurlar.',

                    p9p1: 'Bugünlerde herkesin bir web sitesi var. Gerçekten çok yorucu. Potansiyel bir müşteri şirketinizi arayıp düzgün tasarlanmış bir açılış sayfası bulduğunda ne olur biliyor musunuz? Sizinle iletişime geçebilirler. Hatta hizmetlerinizi satın almaya bile çalışabilirler. Bu kadar baskıya kimin ihtiyacı var ki?',
                    p9p2: 'Bir web sitesine sahip olmayı reddederek, kurumsal hayırseverliğin zirvesine ulaşırsınız. Sıcak bir müşteri adayı isminizi çılgınca Google\'da aratıp hiçbir şey bulamadığında ve anında hüsranla vazgeçtiğinde nereye gider? Doğruca rakiplerinize. Kelimenin tam anlamıyla yerel ekonomiyi tek başınıza ayakta tutuyorsunuz.',
                    p9h1: 'Sektörün En Sevilen Kaybedeni Olmak',
                    p9p3: 'Yaratacağınız iyi niyeti bir düşünün! Rakip ajanslar sizin onurunuza yıllık galalar düzenleyecekler. "En büyük değerimize," diye kadeh kaldıracaklar, "10 dolarlık bir alan adı almayı reddeden o yüce şirkete." B2B sadakati kazanmanın harika bir yolu. Hem de müşterilerinizden değil, rakiplerinizden.',
                    p9p4: 'Sonuç olarak, bir web sitesi sadece çaresiz bir ilgi arayışıdır. Haysiyetinizi koruyun, sunucunuzun fişini çekin ve rakipleriniz artan gelirin korkunç yüküyle boğuşurken siz boş bir gelen kutusunun derin huzurunun tadını çıkarın.'
                }
            },
            work: {
                arcSub: "Pet shop'tan dövme stüdyosuna, pizza restoranından elektrik taahhüt firmasına kadar farklı sektörlerde çalıştık. Tasarladığımız sitelerin tamamı yayında.",
                arcAccent: "çalışan siteler",
                arcTitle: "Gerçek işletmeler, çalışan siteler.",
                reelPlay: "Showreel'i oynat",
                reelPause: "Showreel'i durdur",
                reelLabel: "Showreel",
                count_other: "{{count}} proje",
                count_one: "{{count}} proje",
                accent: "çalışmalarımız",
                headline: "Öne çıkan çalışmalarımız",
                allLink: "Tüm çalışmalar",
                pageTitle: "Çalışmalarımız",
                pageSubtitle: "Her projeye işletmeyi ve müşterilerini tanıyarak başladık. Canlı siteyi görmek için projenin üzerine tıklayabilirsiniz.",
                visit: "Siteyi ziyaret et",
                demo: "Demo",
                items: {
                    petshop6: {
                        type: "Pet shop",
                        place: "Bahçelievler, Ankara",
                        desc: "Kedi ve köpek maması satan online mağaza. Müşteriler sepeti oluşturup siparişi WhatsApp üzerinden onaylıyor; Ankara içi teslimat ücretsiz.",
                        tags: "Online mağaza · WhatsApp sipariş · Türkçe ve İngilizce"
                    },
                    blackinkart: {
                        type: "Dövme ve piercing stüdyosu",
                        place: "Çankaya, Ankara",
                        desc: "Portfolyo, sanatçılar, hijyen bilgisi, online randevu ve 3D dövme önizlemesi olan stüdyo sitesi.",
                        tags: "Web sitesi · Randevu · 3D önizleme"
                    },
                    piercingland: {
                        type: "Piercing mağazası",
                        place: "Bahçelievler, Ankara",
                        desc: "Türkiye geneline gönderim yapan online mağaza. Kategoriler, hazır setler, materyal rehberleri ve piercing deneme sayfası içeriyor.",
                        tags: "Online mağaza · Deneme sayfası · Türkçe ve İngilizce"
                    },
                    balkabagi: {
                        type: "Soğuk sıkım meyve suyu dükkanı",
                        place: "Bahçelievler, Ankara",
                        desc: "Menü, dükkanın hikâyesi, yol tarifi ve arama butonu içeren sade ve renkli bir tanıtım sitesi.",
                        tags: "Web sitesi · Menü · Yol tarifi"
                    },
                    bagizza: {
                        type: "Baget pizza restoranı",
                        place: "Türkiye",
                        desc: "Menü, kampanyalar, şubeler, franchise sayfaları ve sipariş butonu içeren marka sitesi.",
                        tags: "Web sitesi · Menü · Franchise"
                    },
                    zet: {
                        type: "Elektrik taahhüt firması",
                        place: "Lüleburgaz",
                        desc: "Endüstriyel elektrik taahhüt firması için kurumsal site: hizmetler, referanslar, projeler ve teklif formu.",
                        tags: "Kurumsal site · Teklif formu"
                    },
                    nukleon: {
                        type: "Laboratuvar cihazı üreticisi",
                        place: "İvedik OSB, Ankara",
                        desc: "360° 3D ürün inceleme, filtre ve karşılaştırma özellikli ürün kataloğu. Demo olarak hazırlanmıştır; sipariş alımı kapalıdır.",
                        tags: "Katalog · 3D ürün inceleme"
                    }
                }
            },
            marquee: {
                label: "Birlikte çalıştığımız işletmeler",
            },
            manifesto: {
                badge: "Önceliğimiz",
                text: "Potansiyel bir müşterinin işletmenizle ilk teması çoğu zaman telefonunda açtığı web siteniz olur. Menü açılmıyor ya da iletişim bilgilerinize ulaşamıyorsa bir sonraki işletmeye geçer. Bu nedenle önce sitenin telefonda hızlı açılmasına ve ne iş yaptığınızın ilk ekranda anlaşılmasına odaklanıyoruz. Size ulaşmak ise tek dokunuşla mümkün olmalıdır.",
            },
            cards: {
                menu: "Menü · Fiyatlar · İletişim",
                search: "yakınımdaki fırın",
                pin: "Dükkanınız",
                order: "Yeni sipariş",
                paid: "Ödendi",
            },
            tech: {
                index: "Proje dizini",
                reach: "Müşterilerinizin bulunduğu her yerde",
                next: "Sıradaki proje",
                preparing: "Sistem hazırlanıyor",
                online: "Sistem çevrimiçi",
                local: "Saat",
                c1Label: "Web sitesi",
                c1Text: "Telefonda hızlı açılan",
                c1Accent: "bir web sitesi.",
                c2Label: "Online mağaza",
                c2Text: "Günün her saati sipariş alan",
                c2Accent: "bir mağaza.",
                c3Label: "Google ve Haritalar",
                c3Text: "Yakınınızda arama yapan müşteriler",
                c3Accent: "sizi kolayca bulsun.",
                c4Label: "Reklam yönetimi",
                c4Text: "Harcamalarını şeffaf biçimde izlediğiniz",
                c4Accent: "reklamlar.",
                projects_one: "{{count}} canlı proje",
                projects_other: "{{count}} canlı proje",
                studio: "Web · E-ticaret · Arama",
                latest: "Son proje",
                scroll: "Kaydır",
            },
            hero: {
                after: "",
                words: "web sitesi.|online mağaza.|Google görünürlüğü.|reklam yönetimi.",
                before: "İşletmeniz için",
                photoCaption: "Yerel işletmeler için.",
                accent: "web sitesi",
                eyebrow: "Ankara merkezli web stüdyosu",
                recentLabel: "Son işler:",
                headline: "İşletmeniz için web sitesi ve online mağaza.",
                subheadline: "İşletmeniz için web sitesi ve online mağaza tasarlıyor, Google'da bulunmanızı sağlıyoruz. Yayın sonrasındaki talepleriniz için WhatsApp üzerinden bize doğrudan ulaşabilirsiniz.",
                primaryCta: "Ücretsiz Teklif Alın",
                secondaryCta: "İşlerimizi Görün"
            },
            problem: {
                headline1: "Birçok işletmenin bir web sitesi var. ",
                headlineHighlight: "Ancak çoğu beklenen sonucu vermiyor.",
                title1: "Aramalarda görünmüyor",
                desc1: "Müşteriler \"yakınımdaki\" diye arama yapıyor. İşletmeniz Google'da veya Haritalar'da çıkmıyor ya da bilgileri güncel değil.",
                title2: "Telefonda kullanımı zor",
                desc2: "Ziyaretçilerin büyük kısmı telefondan geliyor. Menü, fiyat veya iletişim bilgileri kolayca bulunamadığında siteden ayrılıyorlar.",
                title3: "Sipariş ve randevu alınamıyor",
                desc3: "Müşteri siteden sipariş vermek, randevu almak ya da size ulaşmak istiyor. Bunu yapamadığında başka bir işletmeye yöneliyor.",
                inlineCta: "Sitenizi değerlendirelim"
            },
            servicesMenu: {
                accent: "tek ekipten",
                headline: "Web sitesi ve reklam yönetimi tek ekipten.",
                allLink: "Tüm hizmetler",
                s1: "Web Sitesi",
                d1: "Telefonda hızlı açılan ve doğru görüntülenen bir site. Ne sattığınız, nerede olduğunuz ve size nasıl ulaşılacağı ilk ekranda görünür.",
                s2: "Google ve Haritalar",
                d2: "Yakınınızda arama yapan müşterilerin sizi bulabilmesi için Google İşletme Profilinizi ve sitenizi birlikte optimize ediyoruz.",
                s3: "Reklam Yönetimi",
                d3: "Google, Instagram ve Facebook reklamlarınızı bütçenize göre kurup yönetiyoruz. Her ay harcamaları ve elde edilen sonuçları gösteren bir rapor sunuyoruz.",
                s4: "Logo ve Kurumsal Kimlik",
                d4: "Logonuzu, renklerinizi ve yazı tiplerinizi bir bütün olarak hazırlıyoruz. Böylece tabelada, menüde, kartvizitte ve Instagram'da tutarlı bir görünüm elde edersiniz.",
                s5: "Online Mağaza",
                d5: "Kartla ödeme, stok takibi ve teslimat seçenekleri kurulu olarak teslim edilir. Size yalnızca siparişleri hazırlamak kalır.",
                s6: "Otomasyon",
                d6: "Online randevu, WhatsApp sipariş formu ve otomatik fatura gibi araçlar kuruyoruz. Her hafta elle yürüttüğünüz işlerin bir bölümü bu araçlarla otomatik hale gelir.",
                learnMore: "Ayrıntılı bilgi"
            },
            glitch: {
                title: 'Sizin İçin İyi Web Siteleri Yapıyoruz',
                desc: "ROI paradigmanızı maksimize etmek için blockchain SEO'dan yararlanan sinerji odaklı bir ajansız.",
                btn1: 'Bugün Başlayın',
                btn2: 'Daha Fazla Bilgi',
                disclaimer: 'Az sonra görecekleriniz tamamen reklam amaçlıdır, cihazınıza hiçbir erişim sağlanmamakta ve zarar verilmemektedir.',
                okBtn: 'Tamam',
                terminal: {
                    line1: '> GÜVENLİK PROTOKOLLERİ DEVRE DIŞI BIRAKILIYOR...',
                    line2: '> SIRADAN_ŞABLON_TESPİT_EDİLDİ.',
                    line3: '> DURUM: KABUL EDİLEMEZ.',
                    line4: '> WEBCOM_SİSTEM_YÜKLEMESİ_BAŞLATILIYOR...',
                }
            },
            servicesPage: {
                title: "Hizmetlerimiz",
                subtitle: "Web sitesi, Google görünürlüğü, reklam ve kurumsal kimlik çalışmalarını aynı ekip yürütür. Fiyatlandırma işin kapsamına göre belirlenir. İhtiyacınızı paylaşın, yazılı teklifimizi iletelim.",
                btn: "Teklif Alın",
                s1: {
                    title: "Web Sitesi",
                    desc: "Telefonda hızlı açılan ve doğru görüntülenen bir site. Ne sattığınız, nerede olduğunuz ve size nasıl ulaşılacağı ilk ekranda görünür.",
                    f1: "Mobil uyumlu tasarım",
                    f2: "Türkçe ve İngilizce sürüm",
                    f3: "Arama, harita ve WhatsApp butonları",
                    btn: "Detaylar",
                    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800"
                },
                s2: {
                    title: "Google ve Haritalar",
                    desc: "Yakınınızda arama yapan müşterilerin sizi bulabilmesi için Google İşletme Profilinizi ve sitenizi birlikte optimize ediyoruz.",
                    f1: "Google İşletme profili",
                    f2: "Yerel anahtar kelimeler",
                    f3: "Site hızı ve teknik düzeltmeler",
                    btn: "Detaylar",
                    img: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=800"
                },
                s3: {
                    title: "Reklam Yönetimi",
                    desc: "Google, Instagram ve Facebook reklamlarınızı bütçenize göre kurup yönetiyoruz. Her ay harcamaları ve elde edilen sonuçları gösteren bir rapor sunuyoruz.",
                    f1: "Google Ads",
                    f2: "Instagram ve Facebook reklamları",
                    f3: "Aylık sonuç raporu",
                    btn: "Detaylar",
                    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
                },
                s4: {
                    title: "Logo ve Kurumsal Kimlik",
                    desc: "Logonuzu, renklerinizi ve yazı tiplerinizi bir bütün olarak hazırlıyoruz. Böylece tabelada, menüde, kartvizitte ve Instagram'da tutarlı bir görünüm elde edersiniz.",
                    f1: "Logo tasarımı",
                    f2: "Renkler ve yazı tipleri",
                    f3: "Tabela, menü ve sosyal medya şablonları",
                    btn: "Detaylar",
                    img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800"
                },
                s5: {
                    title: "Online Mağaza",
                    desc: "Kartla ödeme, stok takibi ve teslimat seçenekleri kurulu olarak teslim edilir. Size yalnızca siparişleri hazırlamak kalır.",
                    f1: "Ürün kataloğu",
                    f2: "Kartla ödeme",
                    f3: "Stok ve sipariş takibi",
                    btn: "Detaylar",
                    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800"
                },
                s6: {
                    title: "Otomasyon",
                    desc: "Online randevu, WhatsApp sipariş formu ve otomatik fatura gibi araçlar kuruyoruz. Her hafta elle yürüttüğünüz işlerin bir bölümü bu araçlarla otomatik hale gelir.",
                    f1: "Online randevu",
                    f2: "WhatsApp ve form ile sipariş",
                    f3: "Basit yönetim paneli",
                    btn: "Detaylar",
                    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
                }
            },
            process: {
                more: "Süreci ayrıntılı inceleyin",
                s1: "Tanışma",
                d1: "İşletmenizi ve beklentilerinizi dinliyor, ardından yazılı teklifimizi iletiyoruz.",
                s2: "Tasarım ve geliştirme",
                d2: "Sitenizi sıfırdan tasarlıyor, taslakları her aşamada sizinle paylaşıyoruz.",
                s3: "Yayın",
                d3: "Telefon ve bilgisayarda test ettikten sonra yayına alıyor, Google kaydını tamamlıyoruz.",
                s4: "Destek",
                d4: "Yayından sonra ihtiyaç duyduğunuz değişiklikler için WhatsApp üzerinden bize ulaşabilirsiniz.",
                headline: "Çalışma sürecimiz"
            },
            trust: {
                q1: "Sadece bir web sitesi yapmadılar; bir gelir motoru kurdular. Lead hacmimiz 3 ayda üç katına çıktı.",
                q2: "Stratejik, hızlı ve son derece teknik. Yeni platform eski sistemimizden ışık yılı ötede.",
                headline: 'Müşterilerimiz ne diyor',
            },
            cta: {
                accent: "neler yapabileceğimizi",
                headline: "İşletmeniz için neler yapabileceğimizi konuşalım.",
                desc: "İşletmenizi birkaç cümleyle anlatın. Yapılacak işleri ve maliyetini açık bir şekilde yazılı olarak iletelim. Teklifimiz sizi hiçbir şekilde bağlamaz.",
                primaryBtn: "Ücretsiz Teklif Alın",
                secondaryBtn: "Bize Yazın"
            },
            xray: {
                titlePart1: "Güzel bir vitrin işin yarısıdır.",
                titleHighlight: "Diğer yarısı altyapıdadır",
                subtitle: "Kaydırıcıyı sürükleyin. Solda müşterinin gördüğü arayüz, sağda siparişi ve ödemeyi işleyen kod yer alıyor.",
                labelCore: "Altyapı",
                labelSurface: "Müşterinin gördüğü",
                node1: "Veritabanı",
                node2: "Önbellek",
                uiTitle: "Kulaklık",
                uiPrice: "₺2.999,00",
                uiBtn: "Sepete Ekle",
                uiReviews: "★★★★★ (124 değerlendirme)"
            },
            footer: {
                bigAccent: "sizinki",
                big: "Sıradaki site sizinki olsun.",
                tag: "İşletmeler için web sitesi, online mağaza, Google görünürlüğü ve reklam yönetimi.",
                links: "Sayfalar",
                legal: "Yasal",
                privacy: "Gizlilik Politikası",
                terms: "Kullanım Koşulları",
                rights: "Tüm hakları saklıdır."
            },
            difference: {
                title: "Şakaydı.",
                desc: "Pek çok site hâlâ o ilk ekrandaki gibi görünüyor. Sitemizi inceleyerek farkı kendiniz görebilirsiniz.",
                btn: "Siteyi göster",
                ps: "(Not: Hayır, bilgisayarınızı hacklemedik.)"
            },
            about: {
                titlePart1: "Ankara’da ",
                titleHighlight: "bir web stüdyosu.",
                desc: "Web sitesi, online mağaza ve Google görünürlüğü alanlarında hizmet veriyoruz. Türkiye ve Azerbaycan’daki işletmelerle çalışıyor, her projeye işletmeyi ve sahibini tanıyarak başlıyoruz.",
                positioningTitle: "Yaklaşımımız",
                positioningDesc: "İyi bir sitenin karmaşık olması gerekmez. Telefonda hızlı açılmalı ve Google'da görünmelidir. Müşteri sizi tek dokunuşla arayabilmeli, sipariş veya randevu işlemlerini zahmetsizce tamamlayabilmelidir. Sitelerimizi bu ilkelerle tasarlıyor, yönetim panelini kolayca kullanabileceğiniz sadelikte tutuyoruz.",
                btn: "Bize Ulaşın",
                storyTitle: "Hikâyemiz",
                storyDesc1: "Görsel olarak özenli olduğu halde müşteri getirmeyen sitelere yatırım yapan pek çok işletmeyle karşılaştık. Bu siteler ya Google'da görünmüyordu ya da telefonda iletişim bilgilerine ulaşmak bile zordu.",
                storyDesc2: "WebCom'u bu ihtiyaçtan yola çıkarak kurduk. Web sitesini, Google görünürlüğünü ve reklamları aynı ekip olarak yürütüyor, yayın sonrasındaki desteği de üstleniyoruz. Aracı olmadan doğrudan işletme sahibiyle çalışıyoruz.",
                valuesTitle: "Çalışma ilkelerimiz",
                value1Title: "Açık iletişim",
                value1Desc: "Teknik terimlere boğmadan, sade bir dille anlatırız. Hangi işi neden yaptığımızı her aşamada bilirsiniz.",
                value2Title: "Şeffaf fiyat",
                value2Desc: "Her iş, başlamadan önce yazılı olarak fiyatlandırılır. Sürpriz fatura olmaz.",
                value3Title: "Kalıcı destek",
                value3Desc: "Yayın sonrasındaki değişiklik ve düzeltmeleri de biz üstleniyoruz. Sorularınız için bize dilediğiniz zaman yazabilirsiniz."
            },
            contact: {
                title: "Projenizi konuşalım.",
                desc: "Yeni bir web sitesi, online mağaza, Google görünürlüğü veya reklam yönetimi ihtiyacınızı kısaca paylaşın. Bir iş günü içinde size dönüş yapıyoruz.",
                formTitle: "Bize yazın",
                fields: {
                    fname: "Ad",
                    lname: "Soyad",
                    email: "E-posta",
                    company: "İşletme adı",
                    project: "Projenizden bahsedin",
                    projectPlaceholder: "Örneğin: Menümüzün yer aldığı ve WhatsApp üzerinden sipariş alabileceğimiz bir web sitesi istiyoruz."
                },
                btn: "Gönder",
                sending: "Gönderiliyor...",
                sent: "Mesajınız bize ulaştı. Bir iş günü içinde size dönüş yapacağız.",
                error: "Mesajınız gönderilemedi. Lütfen tekrar deneyin ya da bize e-posta ile ulaşın.",
                infoTitle: "İletişim bilgileri",
                emailTitle: "E-posta",
                officeTitle: "Konum",
                officeDesc: "Ankara, Türkiye",
                callTitle: "Ücretsiz ön görüşme",
                callDesc: "Size uygun bir saatte 30 dakikalık bir görüşme planlayalım.",
                callBtn: "Görüşme Planla"
            },
            common: {
                back: "Geri",
                backHome: "Ana Sayfaya Dön",
            },
            strategy: {
                title: "Ücretsiz teklif alın",
                subtitle: "İşletmenizden kısaca bahsedin. Sizi arayarak ihtiyaçlarınızı değerlendirelim, ardından yazılı teklifimizi iletelim.",
                successTitle: "Teşekkürler, talebiniz bize ulaştı.",
                successDesc: "Bir iş günü içinde sizi arayarak ya da e-posta göndererek uygun bir görüşme saati belirleyeceğiz.",
                noRisk: "Ücretsiz ve taahhütsüz.",
                titlePart1: "İşletmeniz hakkında ",
                titleHighlight: "ücretsiz 30 dakikalık görüşme.",
                desc: "Mevcut sitenizi ve Google'daki görünürlüğünüzü inceliyoruz. Önerdiğimiz değişiklikleri gerekçeleriyle açıklıyor, ardından yazılı teklifimizi iletiyoruz.",
                b1: "Mevcut sitenizin kısa bir değerlendirmesi",
                b2: "Google ve Haritalar'daki görünürlüğünüz",
                b3: "Yapılacak işler için yazılı teklif",
                formTitle: "Görüşmenizi ayarlayın",
                fields: {
                    fname: "Ad",
                    lname: "Soyad",
                    email: "E-posta",
                    company: "İşletme adı",
                    goals: "Nasıl yardımcı olabiliriz?",
                    goalsPlaceholder: "İşletmenizden ve değiştirmek istediğiniz konulardan kısaca bahsedin…"
                },
                btn: "Teklif İste",
                sending: "Gönderiliyor...",
                error: "Form gönderilemedi. Lütfen tekrar deneyin.",
                privacy: "Bilgilerinizi yalnızca bu talep için sizinle iletişime geçmek amacıyla kullanırız.",
                fields_placeholder: {
                    fname: "Ahmet",
                    lname: "Yılmaz",
                    email: "ahmet@dukkaniniz.com",
                    company: "İşletmenizin adı",
                    project: "İşletmenizden ve değiştirmek istediğiniz konulardan bahsedin..."
                }
            }
        }
    },
    az: {
        translation: {
            nav: {
                home: "Ana Səhifə",
                work: "İşlərimiz",
                services: "Xidmətlər",
                process: "İş prosesi",
                blog: "Bloq",
                about: "Haqqımızda",
                contact: "Əlaqə",
                bookCall: "Təklif alın"
            },
            meta: {
                workTitle: "Portfolio: hazırladığımız saytlar | WebCom",
                workDesc: "Pet shop, restoran, döymə studiyası və elektrik şirkəti üçün hazırladığımız saytlar və onlayn mağazalar. Bütün layihələr fəaliyyətdədir.",
                homeTitle: "Sayt sifarişi və hazırlanması, onlayn mağaza, SEO | WebCom",
                homeDesc: "Sayt hazırlanması, onlayn mağaza və SEO. Ankarada yerləşən studiyamız Azərbaycan və Türkiyədəki bizneslərlə onlayn işləyir. Pulsuz təklif alın.",
                aboutTitle: "Haqqımızda | WebCom veb studiyası",
                aboutDesc: "Ankarada yerləşən veb studiya. Sayt və onlayn mağaza hazırlayır, Google-da görünürlük üzərində işləyirik. Hər layihə biznesinizi tanımaqla başlayır.",
                servicesTitle: "Xidmətlər: sayt hazırlanması, onlayn mağaza, SEO | WebCom",
                servicesDesc: "Veb sayt və internet mağaza hazırlanması, Google və Xəritələrdə görünmə (SEO), Instagram və Google reklamları, loqo və korporativ üslub, avtomatlaşdırma.",
                processTitle: "Sayt necə hazırlanır? İş prosesimiz | WebCom",
                processDesc: "İlk görüşdən saytın açılışına qədər dörd mərhələ. Açılışdan sonra da dəstək verməyə davam edirik.",
                blogTitle: "WebCom Bloq | Texnologiya və Satira",
                blogDesc: "WebCom bloqu: texnologiya, startaplar və korporativ dil haqqında satirik yazılar.",
                contactTitle: "Əlaqə: sayt sifarişi üçün müraciət | WebCom",
                contactDesc: "Sayt və ya onlayn mağaza ilə bağlı ehtiyacınızı qısaca yazın. Bir iş günü ərzində qiymət təklifimizi göndəririk.",
                strategyTitle: "Saytın qiyməti nə qədərdir? Pulsuz təklif alın | WebCom",
                strategyDesc: "Sayt, onlayn mağaza və ya SEO üçün pulsuz, öhdəliksiz təklif alın. Biznesiniz barədə qısa məlumat verin, iş planını və qiyməti yazılı göndərək."
            },
            processPage: {
                titlePart1: "İş ",
                titleHighlight: "prosesimiz.",
                subtitle: "Proses dörd mərhələdən ibarətdir. Hər mərhələdə görüləcək işi və onun dəyərini əvvəlcədən bilirsiniz.",
                step1Num: "Addım 01",
                step1Title: "Tanışlıq və araşdırma",
                step1Desc: "Telefon, WhatsApp və ya video zəng vasitəsilə görüşürük. Nə satdığınızı, müştərilərinizin kim olduğunu və saytdan gözləntilərinizi öyrənirik. Ardınca yazılı təklifimizi təqdim edirik.",
                step2Num: "Addım 02",
                step2Title: "Dizayn və hazırlanma",
                step2Desc: "Hazır şablonlardan istifadə etmirik, dizaynı sıfırdan hazırlayırıq. İlkin variantları sizinlə paylaşır, düzəlişləri birgə razılaşdırırıq.",
                step3Num: "Addım 03",
                step3Title: "Test və yoxlama",
                step3Desc: "Hər səhifəni telefonda, planşetdə və kompüterdə yoxlayırıq. Formaların düzgün işlədiyinə əmin olur, ödəniş sistemini sınaq sifarişi ilə test edirik. Saytın yüklənmə sürətini də ölçürük.",
                step4Num: "Addım 04",
                step4Title: "Açılış və dəstək",
                step4Desc: "Saytı yayıma verir və Google-a təqdim edirik. Açılışdan sonra qiymət yeniləmələri, yeni səhifələr və digər dəyişikliklər üçün WhatsApp və ya telefon vasitəsilə bizə müraciət edə bilərsiniz."
            },
            blogPage: {
                titlePart1: 'Korporativ ',
                titleHighlight: 'Boş Boğazlıqlar.',
                subtitle: 'Sinerji, paradiqma və pivot sözlərini eyni cümlədə işlədərək özünü dahi hesab edən qurucular üçün innovativ cəfəngiyatlar.',
                readMore: 'Davamını Oxu',
                posts: {
                    p1Cat: 'Strategiya',
                    p1Title: 'Heç Kimə Lazım Olmayan Məhsulu Necə "Süni İntellekt" Adlandırmaq Olar?',
                    p1Desc: 'Sadə bir tətbiqin domen adına ".ai" yazıb necə 10 milyon dollar investisiya almaq olar? Addım-addım acı bələdçi.',
                    p2Cat: 'Analiz',
                    p2Title: 'Həftədə 100 Saat İşləmək: LinkedIn-in Yeni "Gülməli" Şousu',
                    p2Desc: 'Yuxu yalnız zəiflər üçündür. Şəxsi həyatınızı necə fəda edib bununla trendə çevrilmək olar?',
                    p3Cat: 'Mühəndislik',
                    p3Title: 'Pizza Sifarişi Üçün Çevik (Agile) Sprintlərimiz',
                    p3Desc: 'Dizayner komandanızın pepperoni və marqarita arasında seçim etmək üçün niyə 3 həftəlik sprintə ehtiyacı var?',
                    p4Cat: 'Memarlıq',
                    p4Title: 'Mikroservis Bataqlığı: Hər Şeyi 50 Parçaya Bölməyin Ləzzəti',
                    p4Desc: 'Asanlıqla həll edilə biləcək tək bir xətanı necə 8 ölkəyə yayılan şəbəkə qəzasına çevirmək olar?',
                    p5Cat: 'Marketinq',
                    p5Title: 'Açılış Səhifənizdə Niyə Daha Çox Mücərrəd Sözlər Olmalıdır?',
                    p5Desc: '"Ekosistem", "Sinerji", "İnnovasiya." Heç bir şey demədən özünü necə bahalı göstərmək olar?',
                    p6Cat: 'Mədəniyyət',
                    p6Title: 'İşçi İxtisarını Necə Maraqlı Show-ya Çevirmək Olar?',
                    p6Desc: 'İnsan resurslarına vizyoner yanaşma: Həqiqətən kimin getməli olduğunu müəyyən etmək üçün ofisdə Battle-Royale keçirtdik.',
                    p7Cat: 'Xidmət',
                    p7Title: 'Müştəri İlə "Ghosting" Ünsiyyət Strategiyası',
                    p7Desc: 'İstifadəçi şikayətlərinə tamamilə məhəl qoymamağın məhsulunuzun dəyərini necə artırdığını öyrənin.',
                    p8Cat: 'Startap',
                    p8Title: 'Pivot: Çıxılmaz Vəziyyəti Necə "Yeni Strategiya" Adlandırmaq Olar?',
                    p8Desc: 'Heç kimin istəmədiyi tətbiqinizi "B2B Süni İntellekt həlli" kimi təqdim etməyin sənəti.',
                    p9Cat: 'Brendinq',
                    p9Title: 'Niyə Veb Saytınız Olmamalıdır?',
                    p9Desc: 'Müştərilərinizin rəqiblərinizə qaçmasını təmin etmək üçün rəqəmsal izinizi tamamilə silməyin alicənab yolu.'
                },
                articles: {
                    p1p1: 'Müasir proqram təminatı dünyası bizə bir şeyi öyrədib: Həqiqətən innovasiya etmək çətindir, amma yeni domen almaq inanılmaz dərəcədə asandır. Marketinq mətninizə "Süni İntellektlə İdarə Olunur" yazmaq varkən niyə mürəkkəb neyron şəbəkələri qurasınız ki?',
                    p1p2: 'Düşünün. İnvestorlar onsuz da kodun içinə baxmırlar. Əgər açılış səhifənizdə qaranlıq rejim və parlayan bənövşəyi kürə animasiyası varsa, elmi baxımdan siz artıq bir süni intellekt şirkətisiniz.',
                    p1h1: '"If/Else" Öyrənmə Alqoritmi',
                    p1p3: 'Şəxsi araşdırmalarımız göstərir ki, iç-içə 50 dənə "if/else" yazmaq, necə işlədiyini izah etməkdən imtina etdiyiniz müddətcə "maşın öyrənməsi" sayılır. Kimsə detal soruşsa, "LLM kontekst pəncərələri" haqqında nəsə mızıldanıb yavaş-yavaş otaqdan çıxın.',
                    p1p4: 'Nəticə olaraq, həqiqi proqram yazmağı dayandırın və xüsusi alqoritmik sinerjiniz barədə mətbuat relizləri yazmağa başlayın. İnvestorlar fərqi onsuz da anlamırlar.',

                    p2p1: 'Heç 8 saat yatıb "hustle" mədəniyyətinə xəyanət etdiyiniz üçün vicdan əzabı çəkmisinizmi? Yuxusuzluğun şərəf nişanı sayıldığı və terapiyanın sadəcə "itirilmiş zaman bloku" hesab olunduğu müasir sahibkarlığa xoş gəlmisiniz.',
                    p2p2: 'LinkedIn-də post paylaşmaq üçün gecə saat 3-də boş ofisdə yorğun, amma qərarlı görünən bir selfi çəkdirməli olacaqsınız. Arxa planda strateji olaraq yerləşdirilmiş boş enerji içkisi qutusu varsa, bu sizə əlavə xal qazandıracaq.',
                    p2h1: 'Təvazökar Paylaşımlar Sənəti',
                    p2p3: '"İnsanlar məndən üç startapı necə eyni vaxtda idarə etdiyimi, həm mələk investor olub, həm də İronman-ə necə hazırlandığımı soruşurlar," deyə yazacaqsınız. Əsas məhsulunuzun hələ qeydiyyat ekranında çökdüyünü isə tamamilə unudun. Əsas odur ki, soyuq duş qəbul etdiyinizi və Mark Avreli oxuduğunuzu vurğulayasınız.',
                    p2p4: 'Unutmayın: Əgər bu paylaşımlarınız keçmiş sinif yoldaşlarınızın sizi sosial şəbəkələrdə bloklamasına səbəb olmursa, deməli, kifayət qədər çox işləmirsiniz.',

                    p3p1: 'Heç bir proses, bir konfransdan qayıdan və təyyarədə kitab oxuyan orta səviyyəli menecer tərəfindən məhv edilməyəcək qədər sadə deyil. Gəlin elə nahar yeməyini misal gətirək.',
                    p3p2: 'Komandadan nə yemək istədiklərini soruşmaq əvəzinə, biz möhkəm və çoxfunksiyalı bir Jira paneli tətbiq edirik. Hər bir inqrediyent bir bilet (ticket), hər dilim isə bir dastan (epic) sayılır. Pizzanın tezliyini isə "story points" ilə hesablayırıq.',
                    p3h1: 'Minimum Tətbiq Olunabilən Pepperoni',
                    p3p3: 'İki həftəlik sprint metodologiyası ilə pizzanın gələndə sadəcə soyuq olmasını deyil, həm də rüblük hədəflərimizlə (OKR) mükəmməl uyğunlaşmasını təmin edirik. Kənarların niyə yanması barədə keçirilən "retrospective" toplantısı isə düz üç saat çəkəcək.',
                    p3p4: 'Nəticə etibarilə, əsas odur ki, pizza yeməyək. Əsas odur ki, pizza yemək prosesinin ideya mərhələsini rəqəmsal olaraq sənədləşdirək.',

                    p4p1: 'Tək parçalı kod bazanızın saxlanması çoxmu asandır? Junior proqramçı tətbiqinizdə məlumatların necə axdığını həqiqətən anlaya bilirmi? Bu çox böyük bir "red flag"dır. Sizin mikroservislərə ehtiyacınız var və onlara dünəndən ehtiyacınız var.',
                    p4p2: 'Tətbiqinizi 50 dənə bir-birinin eyni mikro konteynerə bölərək, sadə bir xətanın belə tapılmasının şəbəkə topologiyasında mütəxəssislik və böyük şans tələb etməsini təmin edirsiniz.',
                    p4h1: 'Paylanmış Xəta Dinamikaları',
                    p4p3: 'Mikroservislərin əsl gözəlliyi ondadır ki, biri çökdükdə alınan xəta mesajı, ona digər 49 servisin hansının səbəb olduğu ilə bağlı sizə heç bir məlumat vermir. Bu, Dev-Ops komandası üçün ömürlük iş zəmanəti deməkdir.',
                    p4p4: 'Məqsədiniz AWS dəstək xidmətinin belə telefonu üzünüzə qapatacağı qədər mürəkkəb bir xidmət şəbəkəsi qurmaqdır.',

                    p5p1: 'Potensial müştəri veb saytınıza daxil olub şirkətinizin əslində nə iş gördüyünü dərhal anlayırsa, marketinq komandanız biabırçı şəkildə uğursuz olmuşdur.',
                    p5p2: 'Bütün konkret isimləri abstrakt anlayışlarla əvəz etməyinizi şiddətlə tövsiyə edirik. Heç vaxt "Biz layihə idarəetmə proqramı satırıq" deməyin. Əvəzində deyin: "Biz asinxron iş axınlarını gücləndirən yeni nəsil sinerji paradiqmaları hazırlayırıq."',
                    p5h1: 'Heçliyin Gücü',
                    p5p3: 'İstifadəçi nə qədər az anlasa, inanılmaz dərəcədə inkişaf etmiş və bahalı bir iş gördüyünüzü bir o qədər çox zənn edəcək. "Hərəkətə gətir", "yüksəlt", və "katalizə et" kimi abstrakt fellər korporativ satışın ən böyük sirridir.',
                    p5p4: 'Açılış səhifənizi oxuyan CEO "Vay canına, bunun nə olduğu barədə heç bir fikrim yoxdur, amma bizə mütləq lazımdır" deyirsə, bazarı artıq ələ keçirmisiniz.',

                    p6p1: 'İxtisarlar adətən kədərli və gərgin hadisələrdir. Lakin Web3 və yaradıcı iqtisadiyyat ruhuna uyğun olaraq, nədən bunları daha əyləncəli etməyək? Biz rüblük struktur dəyişikliyinə "gamification" gətirdik.',
                    p6p2: 'İşçilərə Slack-dəki cavab sürətinə və kod aktivliyinə bağlı olaraq rəqəmsal "can barı" verildi. Canı ən az olan 10% işçi "Vida Mərhələsinə" keçdi, orada isə şirkətdə niyə qalmalı olduqlarına dair slayd təqdimatı etməli idilər.',
                    p6h1: 'Liderlik Cədvəli İlə İdarə Edilən HR',
                    p6p3: 'Ofis ekranlarında işçilərin "Həyatda Qalma Xallarını" göstərən canlı cədvəl açaraq, yalnız ibtidai bir qorxu sayəsində məhsuldarlığı 600% artırdıq.',
                    p6p4: 'Sonda, söhbət sadəcə büdcəni ixtisar etməkdən getmir; işçilər üçün unudulmaz bir "işdən çıxarılma səyahəti" yaratmaqdan gedir.',

                    p7p1: 'Ənənəvi "Müştəri Uğuru" modeli artıq köhnəlib. Bir istifadəçi xəta bildirdikdə, hamı dərhal cavab verib problemi həll etməyi təklif edir. Amma biz fərqinə vardıq ki, bu, onları sadəcə daha tələbkar və ərköyün edir.',
                    p7p2: 'Bunun əvəzinə biz "Strateji Sükut (Ghosting)" üsulunu tətbiq edirik. Korporativ bir müştəri kritik texniki xəta biletini (ticket) göndərdikdə, avtomatlaşdırılmış sistemimiz bunu dərhal arxivləyir və həmin müştərini "aşağı prioritetli" siyahısına əlavə edir.',
                    p7h1: 'Əlçatmazlığın Psixologiyası',
                    p7p3: 'Bunu bir münasibət kimi düşünün: Hər mesaja dərhal cavab verən tərəf çarəsiz görünür. Üç həftə sonra geri dönən isə həm məşğul, həm də dəyərlidir. Müştərilərimizə məhəl qoymayaraq, onlarda proqramımızın anlaya bilməyəcəkləri qədər mürəkkəb olduğu fikrini yaradırıq.',
                    p7p4: 'Nəhayət, 45 gün keçdikdən sonra sadəcə FAQ səhifəmizə bir link göndərərək cavab verdikdə, onların bizə olan minnətdarlığının həddi-hüdudu olmur.',

                    p8p1: 'Siz əl işi "kripto-qozlar" üçün mərkəzləşdirilməmiş bazar yeri yaratmaq məqsədilə 18 ay vaxt və 4 milyon dollar xərclədiniz. Açılış günü gəldi və... heç kim tətbiqi yükləmədi. Bəs indi nə etməli?',
                    p8p2: 'Pivot edirsiniz. Amma məhsulu deyil, sadəcə açılış səhifənizi (landing page). Kod eyni qalır, amma marketinq materiallarında bu artıq "Korporativ B2B Süni İntellekt Logistika Mühərriki" kimi təqdim olunur.',
                    p8h1: 'Sərt Pivot Sənəti',
                    p8p3: 'Arxa tərəfin (backend) sadəcə bir yeniyetmə tərəfindən yazılmış "smart contract" olmasının heç bir fərqi yoxdur. Siz artıq "AI" şirkətisiniz. Sayta qaranlıq rejim əlavə edin, menyuya "Proqnozlaşdırma Modelləri" yazın və qiyməti 5000% artırın.',
                    p8p4: 'Startaplar məhsul pis olduğu üçün deyil, investorlara kifayət qədər inamla yalan danışa bilmədikləri üçün uğursuz olurlar.',

                    p9p1: 'Bu günlərdə hər kəsin bir veb saytı var. Bu, həqiqətən çox yorucudur. Potensial bir müştəri şirkətinizi axtarıb peşəkar bir səhifə tapanda nə olur, bilirsinizmi? Onlar sizinlə əlaqə saxlaya bilər, hətta nəsə almağa cəhd edə bilərlər. Bu qədər iş yükünə kimin ehtiyacı var?',
                    p9p2: 'Veb sayt qurmaqdan imtina edərək, siz korporativ xeyriyyəçiliyin zirvəsinə çatırsınız. Bir müştəri adınızı Google-da axtarıb heç nə tapmayanda və məyus olub axtarışdan əl çəkəndə hara gedir? Əlbəttə ki, rəqiblərinizə. Siz təkbaşınıza yerli iqtisadiyyatı ayaqda saxlayırsınız.',
                    p9h1: 'Sektorun Ən Sevilən Məğlubu Olmaq',
                    p9p3: 'Yaradacağınız müsbət imici bir düşünün! Rəqib agentliklər sizin şərəfinizə ziyafətlər təşkil edəcək, "10 dollarlıq domen almaqdan imtina edən o uca ruhlu şirkətin sağlığına" deyə qədəh qaldıracaqlar. Bu, rəqibləriniz arasında sadiqlik yaratmaq üçün dahi bir strategiyadır.',
                    p9p4: 'Nəhayət, veb sayt qurmaq bir növ təslimiyyətdir. Əgər məhsulunuz heç bir interfeys olmadan təkbaşına 10 milyon dollar gətirə bilmirsə, deməli, ən başından uduzmusunuz.',
                }
            },
            work: {
                arcSub: "Pet shop, döymə studiyası, pizzeriya və elektrik şirkəti üçün hazırladığımız saytlar. Bütün layihələr fəaliyyətdədir, onlarla birbaşa tanış ola bilərsiniz.",
                arcAccent: "işləyən saytlar",
                arcTitle: "Real bizneslər, işləyən saytlar.",
                reelPlay: "Showreel-i başlat",
                reelPause: "Showreel-i dayandır",
                reelLabel: "Showreel",
                count_other: "{{count}} layihə",
                count_one: "{{count}} layihə",
                accent: "işlərimiz",
                headline: "Seçilmiş işlərimiz",
                allLink: "Bütün işlər",
                pageTitle: "İşlərimiz",
                pageSubtitle: "Hər layihəyə biznes sahibi ilə ətraflı görüşərək başlamışıq. Canlı saytı açmaq üçün layihənin üzərinə klikləyin.",
                visit: "Sayta keç",
                demo: "Demo",
                items: {
                    petshop6: {
                        type: "Pet shop",
                        place: "Bahçelievler, Ankara",
                        desc: "Pişik və it yemi satan onlayn mağaza. Müştəri səbəti doldurur, sifarişi WhatsApp vasitəsilə təsdiqləyir. Ankara daxilində çatdırılma pulsuzdur.",
                        tags: "Onlayn mağaza · WhatsApp sifarişi · Türk və ingilis dili"
                    },
                    blackinkart: {
                        type: "Döymə və pirsinq studiyası",
                        place: "Çankaya, Ankara",
                        desc: "Portfolio, ustalar, gigiyena qaydaları, onlayn rezervasiya və 3D döymə önizləməsi olan studiya saytı.",
                        tags: "Veb sayt · Rezervasiya · 3D önizləmə"
                    },
                    piercingland: {
                        type: "Pirsinq mağazası",
                        place: "Bahçelievler, Ankara",
                        desc: "Bütün Türkiyəyə çatdırılma edən onlayn mağaza: kateqoriyalar, hazır dəstlər, material bələdçiləri və pirsinq üçün sınaq səhifəsi.",
                        tags: "Onlayn mağaza · Sınaq səhifəsi · Türk və ingilis dili"
                    },
                    balkabagi: {
                        type: "Təbii meyvə şirəsi dükanı",
                        place: "Bahçelievler, Ankara",
                        desc: "Menyu, dükanın hekayəsi, yol təsviri və zəng düyməsi olan sadə və rəngli sayt.",
                        tags: "Veb sayt · Menyu · Yol təsviri"
                    },
                    bagizza: {
                        type: "Baget pizza restoranı",
                        place: "Türkiyə",
                        desc: "Menyu, kampaniyalar, filiallar, françayzinq səhifəsi və sifariş düyməsi olan brend saytı.",
                        tags: "Veb sayt · Menyu · Françayzinq"
                    },
                    zet: {
                        type: "Elektrik podrat şirkəti",
                        place: "Lüleburgaz",
                        desc: "Sənaye elektrik podrat şirkəti üçün korporativ sayt: xidmətlər, referanslar, layihələr və təklif forması.",
                        tags: "Korporativ sayt · Təklif forması"
                    },
                    nukleon: {
                        type: "Laboratoriya avadanlığı istehsalçısı",
                        place: "İvedik OSB, Ankara",
                        desc: "360° 3D məhsul baxışı, filtr və müqayisə imkanları olan məhsul kataloqu. Demo layihə kimi hazırlanıb, sifariş funksiyası aktiv deyil.",
                        tags: "Kataloq · 3D məhsul baxışı"
                    }
                }
            },
            marquee: {
                label: "Birlikdə işlədiyimiz bizneslər",
            },
            manifesto: {
                badge: "Yanaşmamız",
                text: "Potensial müştəri sizi axtaranda çox vaxt ilk gördüyü telefonundakı saytınız olur. Menyu açılmırsa və ya əlaqə nömrəsi tapılmırsa, o, növbəti nəticəyə keçir. Saytları məhz bu ilk saniyələri nəzərə alaraq hazırlayırıq: səhifə tez açılır və fəaliyyətinizi aydın təqdim edir, zəng etmək üçün isə bir toxunuş kifayətdir.",
            },
            cards: {
                menu: "Menyu · Qiymətlər · Əlaqə",
                search: "yaxınlıqdakı çörəkxana",
                pin: "Mağazanız",
                order: "Yeni sifariş",
                paid: "Ödənildi",
            },
            tech: {
                index: "Layihə siyahısı",
                reach: "Müştərilərinizin olduğu hər yerdə",
                next: "Növbəti layihə",
                preparing: "Sistem hazırlanır",
                online: "Sistem onlayndır",
                local: "Saat",
                c1Label: "Veb sayt",
                c1Text: "Telefonda tez açılan, səliqəli",
                c1Accent: "bir sayt.",
                c2Label: "Onlayn mağaza",
                c2Text: "Günün istənilən saatında sifariş qəbul edən",
                c2Accent: "bir mağaza.",
                c3Label: "Google və Xəritələr",
                c3Text: "Yaxınlıqda axtaran müştəri",
                c3Accent: "əvvəlcə sizi görsün.",
                c4Label: "Reklam idarəetməsi",
                c4Text: "Xərclənən hər manatı hesabatla göstərən",
                c4Accent: "reklamlar.",
                projects_one: "{{count}} canlı layihə",
                projects_other: "{{count}} canlı layihə",
                studio: "Veb · E-ticarət · Axtarış",
                latest: "Son layihə",
                scroll: "Sürüşdür",
            },
            hero: {
                after: "",
                words: "veb sayt.|onlayn mağaza.|Google görünürlüyü.|nəticə verən reklamlar.",
                before: "Biznesiniz üçün",
                photoCaption: "Yerli bizneslər üçün.",
                accent: "veb sayt",
                eyebrow: "Ankarada yerləşən veb studiya",
                recentLabel: "Son işlər:",
                headline: "Biznesiniz üçün veb sayt və onlayn mağaza.",
                subheadline: "Sayt və onlayn mağaza hazırlayır, Google-da tapılmağınıza kömək edirik. Açılışdan sonra da WhatsApp və telefon vasitəsilə dəstək veririk.",
                primaryCta: "Pulsuz təklif alın",
                secondaryCta: "İşlərimizə baxın"
            },
            problem: {
                headline1: "Əksər mağazaların artıq saytı var. ",
                headlineHighlight: "Lakin bu saytlar çox vaxt nəticə vermir.",
                title1: "Axtarışda görünmür",
                desc1: "İnsanlar \"yaxınlıqda\" sözü ilə axtarış edir, mağazanız isə Google-da və ya Xəritələrdə görünmür, yaxud məlumatlar köhnəlib.",
                title2: "Mobil cihazda istifadəsi çətindir",
                desc2: "Ziyarətçilərin əksəriyyəti telefondan daxil olur. Menyu, qiymətlər və ya əlaqə nömrəsi çətin tapılırsa, saytı tərk edirlər.",
                title3: "Sifariş və rezervasiya imkanı yoxdur",
                desc3: "Müştəri saytdan sifariş vermək, görüş vaxtı təyin etmək və ya sizinlə əlaqə saxlamaq istəyir. Bu mümkün olmadıqda, rəqibinizə müraciət edir.",
                inlineCta: "Saytınızı qiymətləndirək"
            },
            glitch: {
                title: 'Sizin üçün mükəmməl saytlar qururuq',
                desc: 'ROI paradiqmanızı maksimuma çatdırmaq üçün blockchain SEO-dan yararlanan sinerji yönümlü agentliyik.',
                btn1: 'Bu gün başlayın',
                btn2: 'Ətraflı məlumat',
                disclaimer: 'Bir azdan görəcəkləriniz tamamilə marketinq məqsədlidir; cihazınıza heç bir giriş təmin edilmir və zərər verilmir.',
                okBtn: 'Anladım',
                terminal: {
                    line1: '> TƏHLÜKƏSİZLİK PROTOKOLLARI LƏĞV EDİLİR...',
                    line2: '> SIRADAN_ŞABLON_AŞKAR_EDİLDİ.',
                    line3: '> STATUS: QƏBUL EDİLMƏZDİR.',
                    line4: '> WEBCOM_SİSTEMİ_YÜKLƏNİR...',
                }
            },
            servicesMenu: {
                accent: "bir komandadan",
                headline: "Sayt, Google və reklam bir komandadan.",
                allLink: "Bütün xidmətlər",
                s1: "Veb sayt",
                d1: "Telefonda rahat açılan sayt. Nə satdığınız, ünvanınız və əlaqə nömrəniz ilk ekranda görünür.",
                s2: "Google və Xəritələr",
                d2: "Yaxınlıqda axtarış edən müştərilərin sizi tapması üçün Google Biznes profilinizi və saytınızı birlikdə optimallaşdırırıq.",
                s3: "Reklam idarəetməsi",
                d3: "Google, Instagram və Facebook reklamlarını büdcənizə uyğun qururuq. Hər reklamın nəticəsini aylıq hesabatda aydın şəkildə təqdim edirik.",
                s4: "Loqo və korporativ üslub",
                d4: "Loqo, rəng palitrası və şriftlər. Biznesiniz lövhədə, menyuda, Instagram-da və vizit kartında vahid üslubda təqdim olunur.",
                s5: "Onlayn mağaza",
                d5: "Kartla ödəniş, stok izləmə və çatdırılma seçimləri. Mağazanın texniki tərəfini biz qururuq, siz isə sifarişlərə diqqət ayırırsınız.",
                s6: "Avtomatlaşdırma",
                d6: "Onlayn rezervasiya, WhatsApp sifariş forması və avtomatik faktura. Hər həftə vaxtınızı alan təkrarlanan işləri avtomatlaşdıran sadə alətlər.",
                learnMore: "Ətraflı"
            },
            servicesPage: {
                title: "Xidmətlərimiz",
                subtitle: "Sayt, Google və reklam məsələlərində vahid komanda ilə işləyirsiniz. Qiymət işin həcminə görə müəyyən olunur. Ehtiyacınızı yazın, sizə uyğun təklif hazırlayaq.",
                btn: "Təklif alın",
                s1: {
                    title: "Veb sayt",
                    desc: "Telefonda rahat açılan sayt. Nə satdığınız, ünvanınız və əlaqə nömrəniz ilk ekranda görünür.",
                    f1: "Mobil uyğun dizayn",
                    f2: "Türk və ingilis dilində versiya",
                    f3: "Zəng, xəritə və WhatsApp düymələri",
                    btn: "Ətraflı",
                    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800"
                },
                s2: {
                    title: "Google və Xəritələr",
                    desc: "Yaxınlıqda axtarış edən müştərilərin sizi tapması üçün Google Biznes profilinizi və saytınızı birlikdə optimallaşdırırıq.",
                    f1: "Google Biznes profili",
                    f2: "Yerli açar sözlər",
                    f3: "Sayt sürətinin artırılması və texniki düzəlişlər",
                    btn: "Ətraflı",
                    img: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=800"
                },
                s3: {
                    title: "Reklam idarəetməsi",
                    desc: "Google, Instagram və Facebook reklamlarını büdcənizə uyğun qururuq. Hər reklamın nəticəsini aylıq hesabatda aydın şəkildə təqdim edirik.",
                    f1: "Google Ads",
                    f2: "Instagram və Facebook reklamları",
                    f3: "Aylıq nəticə hesabatı",
                    btn: "Ətraflı",
                    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
                },
                s4: {
                    title: "Loqo və korporativ üslub",
                    desc: "Loqo, rəng palitrası və şriftlər. Biznesiniz lövhədə, menyuda, Instagram-da və vizit kartında vahid üslubda təqdim olunur.",
                    f1: "Loqo dizaynı",
                    f2: "Rənglər və şriftlər",
                    f3: "Lövhə, menyu və sosial media şablonları",
                    btn: "Ətraflı",
                    img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800"
                },
                s5: {
                    title: "Onlayn mağaza",
                    desc: "Kartla ödəniş, stok izləmə və çatdırılma seçimləri. Mağazanın texniki tərəfini biz qururuq, siz isə sifarişlərə diqqət ayırırsınız.",
                    f1: "Məhsul kataloqu",
                    f2: "Kartla ödəniş",
                    f3: "Stok və sifariş izləmə",
                    btn: "Ətraflı",
                    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800"
                },
                s6: {
                    title: "Avtomatlaşdırma",
                    desc: "Onlayn rezervasiya, WhatsApp sifariş forması və avtomatik faktura. Hər həftə vaxtınızı alan təkrarlanan işləri avtomatlaşdıran sadə alətlər.",
                    f1: "Onlayn rezervasiya",
                    f2: "WhatsApp və forma ilə sifariş",
                    f3: "Sadə idarəetmə paneli",
                    btn: "Ətraflı",
                    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
                }
            },
            process: {
                more: "İş prosesi haqqında ətraflı",
                s1: "Tanışlıq",
                d1: "Biznesinizi dinləyir, ehtiyaclarınızı birlikdə dəqiqləşdiririk. Ardınca yazılı təklif göndəririk.",
                s2: "Dizayn və hazırlanma",
                d2: "Dizaynı sıfırdan hazırlayırıq. Hər mərhələni sizinlə paylaşır, rəyinizə əsasən düzəlişlər edirik.",
                s3: "Açılış",
                d3: "Saytı telefonda və kompüterdə yoxlayır, sonra yayıma verib Google-a təqdim edirik.",
                s4: "Dəstək",
                d4: "Açılışdan sonra düzəliş və ya suallarınız üçün WhatsApp və ya telefon vasitəsilə bizə müraciət edə bilərsiniz.",
                headline: "Layihənin mərhələləri"
            },
            trust: {
                q1: "Onlar sadəcə veb sayt yox, real gəlir mühərriki qurdular. Müştəri sayımız 3 ay içində üç dəfə artdı.",
                q2: "Strateji, sürətli və yüksək dərəcədə peşəkar. Yeni platformamız köhnə sistemimizdən işıq illəri qədər öndədir.",
                headline: 'Müştərilərimizin rəyləri',
            },
            cta: {
                accent: "müzakirə edək",
                headline: "Layihənizi müzakirə edək.",
                desc: "Biznesiniz haqqında qısa məlumat verin. Görüləcək işləri və onların dəyərini yazılı şəkildə aydın təqdim edirik. Təklif heç bir öhdəlik yaratmır.",
                primaryBtn: "Pulsuz təklif alın",
                secondaryBtn: "Bizə yazın"
            },
            xray: {
                titlePart1: "Gözəl vitrin işin yarısıdır.",
                titleHighlight: "Digər yarısı arxa tərəfdədir",
                subtitle: "Sürgünü hərəkət etdirin. Solda müştərinin gördüyü interfeys, sağda isə sifarişləri və ödənişləri qəbul edən kod yer alır.",
                labelCore: "Arxa tərəf",
                labelSurface: "Müştərinin gördüyü",
                node1: "Verilənlər bazası",
                node2: "Keş",
                uiTitle: "Qulaqlıq",
                uiPrice: "₺2.999,00",
                uiBtn: "Səbətə əlavə et",
                uiReviews: "★★★★★ (124 rəy)"
            },
            footer: {
                bigAccent: "sizinki",
                big: "Növbəti sayt sizinki olsun.",
                tag: "Bizneslər üçün veb sayt, onlayn mağaza, Google və reklam xidmətləri.",
                links: "Səhifələr",
                legal: "Hüquqi",
                privacy: "Məxfilik Siyasəti",
                terms: "İstifadə Şərtləri",
                rights: "Bütün hüquqlar qorunur."
            },

            difference: {
                title: "Bu, zarafat idi.",
                desc: "Təəssüf ki, bir çox sayt hələ də o ilk ekrana bənzəyir. Hazırladığımız saytlarla aşağıda tanış ola bilərsiniz.",
                btn: "Saytı göstər",
                ps: "(P.S. Narahat olmayın, kompüterinizə heç bir müdaxilə olunmayıb.)"
            },
            about: {
                titlePart1: "Ankarada yerləşən ",
                titleHighlight: "veb studiya.",
                desc: "Türkiyə və Azərbaycandakı bizneslər üçün sayt və onlayn mağaza hazırlayır, onların Google-da görünürlüyü üzərində işləyirik. Hər layihəyə biznesin özünü tanımaqla başlayırıq.",
                positioningTitle: "Yanaşmamız",
                positioningDesc: "Yaxşı saytın mürəkkəb olması vacib deyil. O, tez açılmalı, telefonda rahat oxunmalı və Google-da tapılmalıdır. Müştəri zəng etmək, sifariş vermək və ya görüş təyin etmək istəyəndə lazımi düyməni axtarmamalıdır. Biz məhz belə saytlar hazırlayır, onların idarə olunmasını sadə saxlayırıq.",
                btn: "Bizimlə əlaqə",
                storyTitle: "Hekayəmiz",
                storyDesc1: "Bir çox biznes sahibinin gözəl görünən, lakin müştəri gətirməyən saytlara vəsait xərclədiyini müşahidə etdik. Həmin saytlar Google-da görünmür, telefondan zəng etməyə imkan vermir və sifariş qəbul etmirdi.",
                storyDesc2: "WebCom bu səbəbdən yarandı. Saytın hazırlanmasını, Google-da görünürlüyü və reklamı özümüz həyata keçirir, biznes sahibi ilə birbaşa işləyirik. Açılışdan sonra da əlaqədə qalırıq.",
                valuesTitle: "İş prinsiplərimiz",
                value1Title: "Aydın ünsiyyət",
                value1Desc: "Texniki terminlərdən qaçır, anlaşıqlı dildə danışırıq. Hər addımın səbəbini əvvəlcədən izah edirik.",
                value2Title: "Şəffaf qiymət",
                value2Desc: "Hər iş başlamazdan əvvəl yazılı şəkildə qiymətləndirilir. Razılaşdırılmamış əlavə ödəniş tələb olunmur.",
                value3Title: "Açılışdan sonrakı dəstək",
                value3Desc: "Sayt yayıma çıxdıqdan sonra dəyişiklik, düzəliş və suallarınız üçün bizə müraciət edə bilərsiniz."
            },
            contact: {
                title: "Layihənizi müzakirə edək.",
                desc: "Yeni sayt, onlayn mağaza, Google və ya reklam dəstəyi ilə bağlı ehtiyacınızı qısaca yazın. Bir iş günü ərzində sizə cavab veririk.",
                formTitle: "Bizə yazın",
                fields: {
                    fname: "Ad",
                    lname: "Soyad",
                    email: "E-poçt",
                    company: "Biznesin adı",
                    project: "Layihəniz haqqında",
                    projectPlaceholder: "Məsələn: menyumuzu təqdim edən və WhatsApp vasitəsilə sifariş qəbul edən sayt istəyirik."
                },
                btn: "Mesajı göndər",
                sending: "Göndərilir...",
                sent: "Mesajınız qəbul edildi. Ən qısa zamanda sizinlə əlaqə saxlayacağıq.",
                error: "Mesajınız göndərilmədi. Zəhmət olmasa, yenidən cəhd edin və ya bizə e-poçtla yazın.",
                infoTitle: "Əlaqə məlumatları",
                emailTitle: "E-poçt",
                officeTitle: "Ünvan",
                officeDesc: "Ankara, Türkiyə",
                callTitle: "Pulsuz ilkin görüş",
                callDesc: "Sizə uyğun vaxtda 30 dəqiqəlik görüş təyin edək.",
                callBtn: "Görüş təyin et"
            },
            common: {
                back: "Geri",
                backHome: "Ana səhifəyə qayıt",
            },
            strategy: {
                title: "Pulsuz təklif alın",
                subtitle: "Biznesiniz haqqında qısa məlumat verin. Zəng edərək vəziyyəti birlikdə qiymətləndirək, ardınca yazılı təklif göndərək.",
                successTitle: "Təşəkkürlər, sorğunuz bizə çatdı.",
                successDesc: "Bir iş günü ərzində zəng edərək və ya e-poçt göndərərək uyğun görüş vaxtı təyin edəcəyik.",
                noRisk: "Pulsuz və öhdəliksiz.",
                titlePart1: "Biznesiniz haqqında ",
                titleHighlight: "pulsuz 30 dəqiqəlik görüş.",
                desc: "Saytınızı və Google-da necə göründüyünüzü təhlil edirik. Dəyişdirilməli olan məqamları səbəbləri ilə izah edir, sonra yazılı təklif göndəririk.",
                b1: "Mövcud saytınızın qısa qiymətləndirilməsi",
                b2: "Google və Xəritələrdə görünürlüyünüz",
                b3: "Görüləcək işlər üçün yazılı təklif",
                formTitle: "Görüşünüzü təyin edin",
                fields: {
                    fname: "Ad",
                    lname: "Soyad",
                    email: "E-poçt",
                    company: "Biznesin adı",
                    goals: "Necə kömək edə bilərik?",
                    goalsPlaceholder: "Biznesiniz və dəyişmək istədiyiniz məqamlar barədə qısa məlumat verin…"
                },
                btn: "Təklif istəyin",
                sending: "Göndərilir...",
                error: "Forma göndərilmədi. Zəhmət olmasa, yenidən cəhd edin.",
                privacy: "Məlumatlarınızı yalnız bu sorğu ilə bağlı sizinlə əlaqə saxlamaq üçün istifadə edirik.",
                fields_placeholder: {
                    fname: "Anar",
                    lname: "Məmmədov",
                    email: "anar@magazaniz.az",
                    company: "Mağazanız",
                    project: "Biznesiniz və dəyişmək istədiyiniz məqamlar barədə yazın..."
                }
            }
        }
    }
};

// the URL decides the language (/az/..., /en/..., Turkish at the root)
i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: langFromPath(window.location.pathname),
        fallbackLng: 'tr',
        interpolation: {
            escapeValue: false, // react already safes from xss
        }
    });

// Keep <html lang> in sync so uppercase text uses the right rules (Turkish İ/I)
const syncLang = (lng: string) => { document.documentElement.lang = (lng || 'tr').split('-')[0]; };
syncLang(i18n.language);
i18n.on('languageChanged', syncLang);

export default i18n;
