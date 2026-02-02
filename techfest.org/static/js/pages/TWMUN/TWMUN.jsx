import React, { useState, useEffect, useRef } from "react";
import styled, { createGlobalStyle } from "styled-components";
import { AnimatePresence } from "framer-motion";

import { IoIosMail } from "react-icons/io";
import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { GrMail } from "react-icons/gr";

import PopUp from "./PopUp";
import CommitteePopUp from "./CommitteePopup";
import WelcomeLetter from "./WelcomeLetter.jsx";

import TWMunLogo from "./assets/twmun_logo.png";
import bg_image from "./assets/mun_bg.png";
import bg_image2 from "./assets/mun_bg2.png";
import TFLogo from "./assets/TF_logo.png";

import FlagshipImg from "./assets/CommitteeImages/Flagship.png";
import IpcImg from "./assets/CommitteeImages/IPC.png";
import UnhcrImg from "./assets/CommitteeImages/UNHCR.png";
import UnepImg from "./assets/CommitteeImages/UNEP.png";
import UncswImg from "./assets/CommitteeImages/UNCSW.png";
import UnscImg from "./assets/CommitteeImages/UNSC.png";
import LokSabhaImg from "./assets/CommitteeImages/LokSabha.png";
import EcoFinImg from "./assets/CommitteeImages/ECOFIN.png";
import DisecImg from "./assets/CommitteeImages/DISEC.png";
import CopuosImg from "./assets/CommitteeImages/COPUOS.png";
import FiaImg from "./assets/CommitteeImages/FIA.png";
import UncstdImg from "./assets/CommitteeImages/UNCSTD.png";

const committeesSchool = [
    { n: "UNHCR", i: UnhcrImg },
    { n: "UNEP", i: UnepImg },
    { n: "UNCSW", i: UncswImg },
    { n: "DISEC", i: DisecImg },
    { n: "UNCSTD", i: UncstdImg },
    { n: "COPUOS", i: CopuosImg },
    { n: "FIA", i: FiaImg },
];

const committeesClg = [
    { n: "UNSC", i: UnscImg },
    { n: "ECOFIN", i: EcoFinImg },
    { n: "LOKSABHA", i: LokSabhaImg },
    { n: "IPC", i: IpcImg },
    { n: "FLAGSHIP", i: FlagshipImg },
];

const faqData = [
    {
        q: "What is Model United Nations?",
        a: "Model United Nations (also Model UN or MUN) is an academic simulation of the United Nations that aims to educate and encourage participants to discuss about major issues concerning the world, topics in international relations, diplomacy and the United Nations agenda.",
    },
    {
        q: "What are the dates of Techfest World MUN?",
        a: "Techfest World MUN, IIT Bombay, is a two-day conference and will be held during Techfest 2025 from the 23rd to the 24th of December, 2025.",
    },
    {
        q: "Who can register for TWMUN, IIT Bombay?",
        a: "All students with a valid ID card of their high school or college can register for TWMUN, IIT Bombay. However, exceptional cases are sometimes made for recent graduates.",
    },
    {
        q: "What awards will be provided at TWMUN 2025?",
        a: "The awards will be presented at the discretion of the chairs of each committee and will include Best Delegate and High Commendations. A Best Delegation award will also be provided.",
    },
    {
        q: "What is a delegation?",
        a: "To qualify as a delegation, a group must consist of six or more participants applying together. This group can represent an institution, either a school or a college, or it can be a non-institutional team.",
    },
    {
        q: "What are the changes in the Delegation Policy this year?",
        a: "To ensure inviolability and in the best interest of everyone attending the conference, all private delegations must now be approved by Techfest organizers. A key requirement for this approval is a letter of support from the delegation's educational institution, which validates their participation and affiliation.",
    },
    {
        q: "When will the study guides be released?",
        a: "The study guides will be released approximately one month before the conference.",
    },
    {
        q: "What is a Flagship Committee?",
        a: "The Flagship committee of Techfest WorldMUN always has a unique agenda. The excellent quality of debate and expertise of the chairs make it a great learning experience.",
    },
    {
        q: "I am a first-time MUNner. What should I expect?",
        a: "An intellectual challenge! Follow basic steps, which include reading your study guides, being well prepared for your agendas, and being ready to speak during the conference. Take multiple opportunities and participate during the moderated and unmoderated caucus. Focus on managing your country's interests and speaking clearly.",
    },
    {
        q: "What is the dress code for Techfest World MUN 2025?",
        a: `The Dress Code for Techfest World MUN 2025 is 
        Day 1: Indian formals,
        Day 2: Western formals`,
    },
    {
        q: "What is the venue?",
        a: "Techfest World Model United Nations will be held on the campus of IIT Bombay.",
    },
    {
        q: "Will there be accommodation provided at IIT Bombay campus?",
        a: "Accommodation will be provided at IIT Bombay, at an additional cost. You can  find all details on Techfest's official website.",
    },
];

const aboutUsData = [
    {
        title: "About TWMUN",
        content: `Techfest World Model United Nations is finally back offline,
    on the grounds of IIT Bombay. It acts as a benchmark platform for advanced
    debate on the social, political and economic facets of the world at large.
    Through its forum of excellence, Techfest World Model United Nations has
    created an unparalleled legacy of robust debate involving members of the
    youth from across the world. This year, Techfest World Model United Nations
    promises to be bigger, bolder and better.`,
    },
    {
        title: "About Techfest",
        content: `Techfest is the Annual Science and Technology Festival of IIT Bombay,
     initiated in 1998 with a mission to promote technology, scientific thinking,
    and innovation. Now in its 26th Edition, Techfest has grown to be Asia's
    Largest Science & Technology Festival with an astounding annual footfall of
    1.75+ lakh, and an extensive network of over 3000 colleges, including more
    than 500 international universities. With a plethora of workshops, competitions,
    lectures, conferences, exhibitions, performances, concerts and various other events,
    Techfest is not just a college festival, it is an experience that you will cherish
    forever!`,
    },
    {
        title: "Welcome Letter",
        content: `Model United Nations (MUN) conferences are more than just competitive events; they're 
    vital forums that connect us to our potential for change. While the initial draw might be the 
    allure of representing a country and solving a global problem, the true value of MUNs lies in 
    their lasting impact. After years of experience, we've found that these events cultivate 
    essential skills like diplomacy, courtesy, and collaboration. They create a space where 
    students can voice their concerns without hindrance, fostering a culture of mutual respect and 
    understanding. This focus on growth is at the heart of Techfest World Model United Nations 
    2025. We've adopted an inclusive approach to learning, ensuring that every participant feels 
    empowered. Our Secretariat and the unparalleled Executive Board are dedicated to providing 
    an experience where you will leave with far more knowledge and a network of valuable 
    connections. The friendships and insights gained at a conference like this are a far more 
    permanent mark than any award.
`,
    },
];

const committeeData = [
    {
        title: "UNHCR",
        content: "",
        agenda: "Reviewing the Principle of Non-Refoulement in light of Migration Discourses.",
    },
    {
        title: "UNEP",
        content: "",
        agenda: "Reevaluating Measures for the Sustainable Use and Protection of Global Freshwater Resources.",
    },
    {
        title: "UNCSW",
        content: "",
        agenda: "Discussing the Opportunities and Impact of Women's Participation in STEM Fields.",
    },
    {
        title: "DISEC",
        content: "",
        agenda: "Deliberating on the Impact of Improvised Devices on Contemporary Conflicts.",
    },
    {
        title: "UNCSTD",
        content: "",
        agenda: "Assessing Regulatory Strategies for Gene Modification Techniques.",
    },
    {
        title: "COPUOS",
        content: "",
        agenda: "Developing Policies to Govern Privatisation of Space Tourism.",
    },
    {
        title: "FIA",
        content: "",
        agenda: "Evaluating Possible Revisions to the Formula 1 Calendar.",
    },
    {
        title: "UNSC",
        content: ``,
        agenda: "Addressing the Conflict in Myanmar and Its Impact on Regional Stability.",
    },
    {
        title: "ECOFIN",
        content: "",
        agenda: "Reviewing the Global Sovereign Debt Architecture and its Implications on Financial Stability.",
    },
    {
        title: "LOKSABHA",
        content: "",
        agenda: "Reassessing Electoral Laws and Procedures to Uphold Electoral Integrity.",
    },

    { title: "IPC", content: "", agenda: "Journalism & Photography" },
    {
        title: "FLAGSHIP",
        content: "",
        agenda: "At this summit, delegates will discuss multifaceted issues, prioritizing solving the problems in the present to safeguard the future. More details to roll out soon!",
    },
];

const secretariats = [
    {
        position: "ADVISORY BOARD",
        name: "Pratyush Dugar",
        mail: "",
        number: "+91 77385 71273",
    },
    {
        position: "ADVISORY BOARD",
        name: "Adam Mamode",
        mail: "",
        number: "+44 77657 58440",
    },
    {
        position: "DIRECTOR GENERAL",
        name: "Himanshi Garg",
        mail: "",
        number: "+91 80007 87496",
    },
    {
        position: "SECRETARY GENERAL",
        name: "Kritika Kumari",
        mail: "",
        number: "+91 99692 73428",
    },
    {
        position: "DEPUTY SECRETARY GENERAL",
        name: "Khush Trivedi",
        mail: "",
        number: "+91 96999 78484",
    },
    {
        position: "CHARGE D'AFFAIRES",
        name: "Aiden Juneja",
        mail: "",
        number: "+91 95600 46431",
    },
    {
        position: "CHIEF INFORMATION OFFICER",
        name: "Reyani Panchel",
        mail: "",
        number: " ",
    },
    {
        position: "CHIEF OF STAFF",
        name: "Purab Shah",
        mail: "",
        number: "+91 77100 37754",
    },
    {
        position: "DIRECTOR OF COMMUNICATIONS",
        name: "Aasritha Rudararju",
        mail: "",
        number: " ",
    },
    {
        position: "LIAISON OFFICER",
        name: "Anay Kulkarni",
        mail: "",
        number: " ",
    },
    {
        position: "USG PR",
        name: "Harsh Thakkar",
        mail: "",
        number: " ",
    },
    {
        position: "USG RESEARCH",
        name: "Manan Mehta",
        mail: "",
        number: " ",
    },
    {
        position: "USG RESEARCH",
        name: "Suzanne Khan",
        mail: "",
        number: " ",
    },
    {
        position: "USG DESIGN",
        name: "Kshitij Jhalak",
        mail: "",
        number: " ",
    },
    {
        position: "USG DESIGN",
        name: "Pranshu Sinha",
        mail: "",
        number: " ",
    },
    {
        position: "USG TECHNOLOGY",
        name: "Aayush Kapoor",
        mail: "",
        number: " ",
    },
];

const RegistrationTexts = [
    {
        title: "Delegate Registrations",
        content: `Lorem Ipsum is simply dummy text of the printing and typesetting industry.
               Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
                when an unknown printer took a galley of type and scrambled it to make
                 a type specimen book. It has survived not only five centuries`,
        link: "https://forms.gle/mHww3MFBZqU1AARv7",
    },
    {
        title: "Delegation Registrations",
        content: `Lorem Ipsum is simply dummy text of the printing and typesetting industry.
               Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
                when an unknown printer took a galley of type and scrambled it to make
                 a type specimen book. It has survived not only five centuries`,
        link: "https://forms.gle/3UogyGe7Zawkx1W96",
    },
    {
        title: "Non-Institutional Delegation",
        content: `Lorem Ipsum is simply dummy text of the printing and typesetting industry.
               Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
                when an unknown printer took a galley of type and scrambled it to make
                 a type specimen book. It has survived not only five centuries`,
        link: "https://forms.gle/jWXfpaUWXAm9xEuH7",
    },
    {
        title: "Study Guides",
        content: `Lorem Ipsum is simply dummy text of the printing and typesetting industry.
               Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
                when an unknown printer took a galley of type and scrambled it to make
                 a type specimen book. It has survived not only five centuries`,
        link: "",
    },
];

const FaqComponent = ({ q, a, index, openIndex, setOpenIndex }) => {
    const isOpen = index === openIndex;

    const toggleFAQ = () => {
        setOpenIndex(isOpen ? null : index);
    };

    return (
        <FAQItem isOpen={isOpen}>
            <h4 onClick={toggleFAQ}>
                {isOpen ? "-" : "+"} {q}
            </h4>
            <p>{a}</p>
        </FAQItem>
    );
};

const SecretariatComponent = ({ position, name, mail, number }) => {
    return (
        <SecContainer>
            <SecreteraitItem>
                <SecreteraitText>
                    <h1>{position}</h1>
                    <h2>{name}</h2>
                    <p>{mail}</p>
                    <p>{number}</p>
                </SecreteraitText>
            </SecreteraitItem>
        </SecContainer>
    );
};

function TWMUN() {
    const [openFaqIndex, setOpenFaqIndex] = useState(0);
    const [isPopupOpen, setPopupOpen] = useState(true);
    const [popupContent, setPopupContent] = useState(null);
    const [committeePopupContent, setCommitteePopupContent] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const activeRegistration = RegistrationTexts[activeIndex];

    const regRef = useRef(null);

    useEffect(() => {
        // If a popup is open, disable scrolling on the body
        if (popupContent) {
            document.body.style.overflow = "hidden";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [popupContent]);

    useEffect(() => {
        // If a popup is open, disable scrolling on the body
        if (committeePopupContent) {
            document.body.style.overflow = "hidden";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [committeePopupContent]);

    const openPopup = (data) => {
        setPopupContent(data);
    };

    const closePopup = () => {
        setPopupContent(null);
    };

    const openCommPopup = (data) => {
        setCommitteePopupContent(data);
    };

    const closeCommPopup = () => {
        setCommitteePopupContent(null);
    };

    const redirectToRegistration = () => {
        window.open(activeRegistration.link, "_blank");
    };

    const scrollToRegistration = () => {
        if (regRef.current) {
            const yOffset = -window.innerHeight * 0.2;
            const y =
                regRef.current.getBoundingClientRect().top +
                window.scrollY +
                yOffset;

            window.scrollTo({ top: y, behavior: "smooth" });
        }
    };

    return (
        <>
            <AppContainer>
                <HeroSection>
                    <Header>
                        <img src={TWMunLogo} alt="Techfest World Mun Logo" />
                        <h1>TECHFEST WORLD MUN</h1>
                        <p>Nexus For Change</p>
                    </Header>
                    <RegisterButton onClick={scrollToRegistration}>
                        Register Now
                    </RegisterButton>
                </HeroSection>

                <Section>
                    <AnimatePresence>
                        {popupContent &&
                            popupContent.title !== "Welcome Letter" && (
                                <PopUp
                                    key="my_popup"
                                    onClose={closePopup}
                                    title={popupContent.title}
                                    content={popupContent.content}
                                ></PopUp>
                            )}
                    </AnimatePresence>
                    <AnimatePresence>
                        {popupContent &&
                            popupContent.title === "Welcome Letter" && (
                                <WelcomeLetter
                                    key="my_popup"
                                    onClose={closePopup}
                                    title={popupContent.title}
                                    content={popupContent.content}
                                ></WelcomeLetter>
                            )}
                    </AnimatePresence>

                    <SectionTitle>About Us</SectionTitle>
                    <AboutUsContent>
                        <AboutUsContainer>
                            <AboutUsCircle
                                onClick={() => openPopup(aboutUsData[0])}
                            >
                                <img
                                    src={TWMunLogo}
                                    alt="TWMun Logo"
                                    style={{ width: "80%" }}
                                />
                            </AboutUsCircle>
                            <AboutUsText>TWMUN</AboutUsText>
                        </AboutUsContainer>

                        <AboutUsContainer>
                            <AboutUsCircle
                                onClick={() => openPopup(aboutUsData[1])}
                            >
                                <img
                                    className="tflogo"
                                    src={TFLogo}
                                    alt="Techfest Logo"
                                />
                            </AboutUsCircle>
                            <AboutUsText>Techfest</AboutUsText>
                        </AboutUsContainer>

                        <AboutUsContainer>
                            <AboutUsCircle
                                onClick={() => openPopup(aboutUsData[2])}
                            >
                                <IoIosMail
                                    className="welcomemail"
                                    color="white"
                                    size="9rem"
                                />
                                {/* <img src={TWMunLogo} alt='Welcome Letter' style={{width: "80%"}}/> */}
                            </AboutUsCircle>
                            <AboutUsText>Welcome Letter</AboutUsText>
                        </AboutUsContainer>
                    </AboutUsContent>
                </Section>

                <FloatingSection bgImage={bg_image2}>
                    <FloatingPanel>
                        <AnimatePresence>
                            {committeePopupContent && (
                                <CommitteePopUp
                                    onClose={closeCommPopup}
                                    title={committeePopupContent.title}
                                    agenda={committeePopupContent.agenda}
                                    content={committeePopupContent.content}
                                ></CommitteePopUp>
                            )}
                        </AnimatePresence>
                        <SectionTitle>Committees</SectionTitle>
                        <SectionTitle>School</SectionTitle>
                        <CommitteesGrid>
                            {committeesSchool.map((c) => (
                                <CommitteeLogo
                                    key={c.n}
                                    onClick={() =>
                                        openCommPopup(
                                            committeeData[
                                                committeeData.findIndex(
                                                    (item) => item.title === c.n
                                                )
                                            ]
                                        )
                                    }
                                >
                                    <img src={c.i} alt={`${c.n} logo`} />
                                </CommitteeLogo>
                            ))}
                        </CommitteesGrid>
                        <SectionTitle>College</SectionTitle>
                        <CommitteesGrid>
                            {committeesClg.map((c) => (
                                <CommitteeLogo
                                    key={c.n}
                                    onClick={() =>
                                        openCommPopup(
                                            committeeData[
                                                committeeData.findIndex(
                                                    (item) => item.title === c.n
                                                )
                                            ]
                                        )
                                    }
                                >
                                    <img src={c.i} alt={`${c.n} logo`} />
                                </CommitteeLogo>
                            ))}
                        </CommitteesGrid>
                    </FloatingPanel>
                </FloatingSection>

                <div ref={regRef}>
                    <RegistrationSection>
                        <SectionTitle>REGISTRATION</SectionTitle>
                        <RegHeaders>
                            {RegistrationTexts.map((reg, index) => (
                                <button
                                    key={reg.title}
                                    className={
                                        index === activeIndex ? "active" : ""
                                    }
                                    onClick={() => setActiveIndex(index)}
                                >
                                    {reg.title}
                                </button>
                            ))}
                        </RegHeaders>
                        <RegistrationDetails>
                            <h1>{activeRegistration.title}</h1>
                        </RegistrationDetails>
                        {activeRegistration.title !== "Study Guides" ? (
                            <RegisterButton onClick={redirectToRegistration}>
                                Register Now
                            </RegisterButton>
                        ) : (
                            <h2>Coming Soon...</h2>
                        )}
                    </RegistrationSection>
                </div>

                <FloatingSection bgImage={bg_image}>
                    <FloatingPanel>
                        <SectionTitle>Frequently Asked Questions</SectionTitle>
                        <FAQContainer>
                            {faqData.map((faq, index) => (
                                <FaqComponent
                                    key={index}
                                    index={index}
                                    openIndex={openFaqIndex}
                                    setOpenIndex={setOpenFaqIndex}
                                    q={faq.q}
                                    a={faq.a}
                                />
                            ))}
                        </FAQContainer>
                    </FloatingPanel>
                </FloatingSection>

                <FloatingSection bgImage={bg_image}>
                    <FloatingPanel className="secry">
                        <SectionTitle>Secreterait</SectionTitle>
                        <SecreteraitGrid>
                            {secretariats.map((s) => (
                                <SecretariatComponent
                                    key={s.name}
                                    position={s.position}
                                    name={s.name}
                                    mail={s.mail}
                                    number={s.number}
                                />
                            ))}
                        </SecreteraitGrid>
                    </FloatingPanel>
                </FloatingSection>

                <ContactUsSection>
                    <h2>Contact Us</h2>

                    <Contacts>
                        <ContactItem>
                            <FaLocationDot size="1.5rem" />
                            <ContactText>
                                Techfest Office Students' Activity Center IIT
                                Bombay, Powai, Mumbai Maharashtra, India -
                                400076
                            </ContactText>
                        </ContactItem>

                        <ContactItem>
                            <FaPhoneAlt size="1.5rem" />
                            <ContactText>
                                Get in touch with the Secretariat
                                <br />
                                <br />
                                Contact: +91 77100 37754
                                <br />
                                Contact: +91 96999 78484
                            </ContactText>
                        </ContactItem>

                        <ContactItem>
                            <GrMail size="1.5rem" />
                            <ContactText>mun@techfest.org</ContactText>
                        </ContactItem>
                    </Contacts>
                </ContactUsSection>
            </AppContainer>
        </>
    );
}

export default TWMUN;

const AppContainer = styled.div`
    text-align: center;
    overflow-x: hidden;
`;

const HeroSection = styled.header`
    background-color: #00123a;
    padding: 10rem 1rem;
    color: white;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    @media (max-width: 768px) {
        padding: 6rem 1rem;
    }
`;

const Header = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;

    img {
        width: 20%;
        height: auto;
        margin-bottom: 1rem;
    }

    h1 {
        font-size: 3.5rem;
        margin: 0.5rem 0 0.2rem 0;
        font-weight: 700;
    }

    p {
        margin-top: 1rem;
        margin-bottom: 0.8rem;
        font-size: 2rem;
        font-style: italic;
        font-weight: 600;
        letter-spacing: 1px;
    }

    @media (max-width: 768px) {
        img {
            width: 35%;
        }
        h1 {
            font-size: 2.5rem;
        }
        p {
            font-size: 1.5rem;
        }
    }

    @media (max-width: 480px) {
        img {
            width: 50%;
        }
        h1 {
            font-size: 2rem;
        }
        p {
            font-size: 1.2rem;
        }
    }
`;

const RegisterButton = styled.button`
    background-color: #198b91;
    color: white;
    border: none;
    padding: 0.6rem 4rem;
    font-size: 1.5rem;
    cursor: pointer;
    transition: background-color 0.3s ease;
    text-transform: uppercase;

    &:hover {
        background-color: #198b9191;
    }

    @media (max-width: 480px) {
        font-size: 1.2rem;
        padding: 0.6rem 2.5rem;
    }
`;

const Section = styled.section`
    padding: 5rem 2rem 12rem 0;
    background-color: ${(props) => props.bgColor || "#F7EBCD"};

    @media (max-width: 768px) {
        padding: 4rem 1rem 8rem;
    }
`;

const SectionTitle = styled.h1`
    font-size: 2rem;
    color: #0c2340;
    margin-bottom: 3rem;
    text-transform: uppercase;
    letter-spacing: 2px;
    position: relative;

    &::after {
        content: "";
        display: block;
        width: 60px;
        height: 3px;
        background-color: #198b91;
        margin: 0.5rem auto 0;
    }

    @media (max-width: 480px) {
        font-size: 1.8rem;
    }
`;

const AboutUsContent = styled.div`
    display: flex;
    justify-content: center;
    gap: 10rem;
    flex-wrap: wrap;

    @media (max-width: 1024px) {
        gap: 5rem;
    }

    @media (max-width: 768px) {
        flex-direction: column;
        align-items: center;
        gap: 4rem;
    }
`;

const AboutUsContainer = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
`;

const AboutUsCircle = styled.div`
    width: 220px;
    height: 220px;
    border-radius: 50%;
    background: radial-gradient(circle, #0032a0, #00123a);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);

    &:hover {
        cursor: pointer;
        transform: scale(1.2);
        transition: transform 0.5s ease-in-out;
    }
    transition: transform 0.5s ease-in-out;

    @media (max-width: 480px) {
        width: 180px; // Smaller circles
        height: 180px;
        .tflogo {
            width: 60%;
        }
        svg {
            width: 6rem;
            height: 6rem;
        }
    }
`;

const AboutUsText = styled.div`
    font-size: 2rem;
    margin-top: 2rem;

    @media (max-width: 480px) {
        font-size: 1.7rem;
    }
`;

const FloatingSection = styled.div`
    padding: 5rem 1rem;
    position: relative;
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
    background-image: url(${(props) => props.bgImage});
    color: white;

    &::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0, 0, 0, 0.4);
        backdrop-filter: blur(2px);
    }
`;

const FloatingPanel = styled.div`
    position: relative;
    z-index: 1;
    background-color: #f7ebcdb3;
    max-width: 900px;
    margin: 15rem auto 0 auto;
    padding: 3rem 2rem;
    border-radius: 10px;
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);

    &.secry {
        margin: 0 auto;
    }

    @media (max-width: 768px) {
        margin: 5rem auto 0;
        padding: 2rem 1rem;
    }
`;

const CommitteesGrid = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 3rem;

    @media (max-width: 768px) {
        grid-template-columns: repeat(2, 1fr);
        gap: 2rem;
    }
    @media (max-width: 480px) {
        grid-template-columns: repeat(2, 1fr);
        padding: 0;
        gap: 1.5rem;
    }
`;

const CommitteeLogo = styled.div`
    width: 12vw;
    min-width: 150px;
    height: auto;
    color: white;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    transition: transform 0.3s ease, box-shadow 0.3s ease;

    @media (max-width: 1024px) {
        width: 17vw;
    }

    img {
        width: 100%;
        height: 100%;
        margin-bottom: 10px;
    }

    &:hover {
        transform: scale(1.2);
        cursor: pointer;
    }
`;

const RegistrationSection = styled(Section)`
    display: flex;
    flex-direction: column;
    background-color: #f7ebcd;
    justify-content: space-around;
    align-items: center;
    flex-wrap: wrap;
    gap: 2rem;

    h3 {
        font-size: 1.8rem;
        color: #00123a;
        margin-bottom: 1rem;
    }

    @media (max-width: 480px) {
        gap: 1rem;
    }
`;

const RegHeaders = styled.div`
    text-align: center;
    display: flex;
    gap: 4rem;
    border-bottom: 1px solid black;
    position: relative;

    button {
        display: block;
        color: #1e3a8a;
        text-decoration: none;
        font-weight: bold;
        font-size: 1rem;
        border: none;
        background: none;
        cursor: pointer;
        padding: 0.5rem 1rem;
        z-index: 1;

        &.active {
            background-color: #f7ebcd;
            border: 1px solid black;
            border-bottom: 1px solid #f7ebcd;
            margin-bottom: -1px;
        }
    }

    @media (max-width: 768px) {
        flex-direction: column;
        gap: 1.5rem;
        border: none;

        button.active {
            border: none;
            margin-bottom: 0;
            text-decoration: underline;
        }
    }
`;

const RegistrationDetails = styled.div`
    max-width: 1000px;
    padding: 0 1rem;
`;

const FAQContainer = styled.div`
    text-align: left;
    color: #333;
`;

const FAQItem = styled.div`
    margin-bottom: 1.5rem;
    border-bottom: 1px solid #ddd;
    padding-bottom: 1.5rem;
    display: grid;
    grid-template-rows: auto ${(props) => (props.isOpen ? "1fr" : "0fr")};
    transition: grid-template-rows 0.35s ease-in-out;

    &:last-child {
        border-bottom: none;
        padding-bottom: 0;
    }

    h4 {
        font-size: 1.4rem;
        color: #0c2340;
        margin: 0 0 0.5rem 0;
        cursor: pointer;
    }

    p {
        font-size: 1.2rem;
        color: black;
        margin: 0;
        line-height: 1.6;
        overflow: hidden;
    }

    @media (max-width: 480px) {
        h4 {
            font-size: 1.2rem;
        }
        p {
            font-size: 1rem;
        }
    }
`;

const SecreteraitGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
    justify-items: center;
    padding: 2rem 2rem;

    @media (max-width: 768px) {
        grid-template-columns: repeat(2, 1fr);
        padding: 1rem;
    }
    @media (max-width: 480px) {
        grid-template-columns: 1fr;
        gap: 2rem;
    }
`;

const SecContainer = styled.div`
    height: 130px;
    width: 95%;
`;

const SecreteraitItem = styled.div`
    position: relative;
    height: 100px;
    color: white;
    // border: 2px solid black;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
    transition: height 0.3s ease, box-shadow 0.3s ease;

    &:hover {
        height: 120px;
    }
`;

const SecreteraitText = styled.div`
    position: absolute;
    width: 100%;
    background: linear-gradient(
        to top,
        #b7d7c8cc,
        rgba(0, 0, 0, 0.4),
        transparent
    );

    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: center;
    text-align: center;
    padding-bottom: 10px;

    h1 {
        font-size: 16px;
        color: black;
        margin: 0.5rem 0;

        @media (max-width: 480px) {
            font-size: 14px;
        }
    }

    h2 {
        text-shadow: 2px 2px 1px rgba(0, 0, 0);
        margin: 0;

        @media (max-width: 480px) {
            font-size: 20px;
        }
    }

    p {
        color: black;
        margin: 0;
    }
`;

const ContactUsSection = styled.div`
    background-color: #00123a;
    padding: 5rem 0;
    color: white;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding-top: 3rem;
    width: 100%;
    height: 100%;

    h2 {
        font-size: 2rem;
    }
`;

const Contacts = styled.div`
    display: flex;
    justify-content: center;
    gap: 8rem;
    margin-top: 2rem;

    @media (max-width: 1024px) {
        gap: 3rem;
    }

    @media (max-width: 768px) {
        flex-direction: column;
        align-items: center;
        gap: 3rem;
    }
`;

const ContactItem = styled.div``;

const ContactText = styled.p`
    width: 300px;
`;
