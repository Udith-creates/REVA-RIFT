"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
    [377], {
        53776: (n, e, t) => {
            t.r(e), t.d(e, {
                default: () => ne
            });
            var i, a, o, r, s, d = t(57528),
                l = t(65043),
                c = t(1529),
                m = t(59570),
                h = t(50423),
                p = t(60184),
                g = t(23156),
                x = t(32620),
                u = t(75030),
                f = t(70579);
            const b = {
                    hidden: {
                        opacity: 0
                    },
                    visible: {
                        opacity: 1
                    }
                },
                y = {
                    hidden: {
                        y: "-50px",
                        opacity: 0
                    },
                    visible: {
                        y: "0",
                        opacity: 1,
                        transition: {
                            duration: .3,
                            ease: "easeOut"
                        }
                    }
                },
                A = n => {
                    let {
                        title: e,
                        content: t,
                        onClose: i
                    } = n;
                    return (0, f.jsx)(w, {
                        onClick: i,
                        variants: b,
                        initial: "hidden",
                        animate: "visible",
                        exit: "hidden",
                        children: (0, f.jsxs)(v, {
                            onClick: n => n.stopPropagation(),
                            variants: y,
                            children: [(0, f.jsx)(I, {
                                onClick: i,
                                children: "\xd7"
                            }), (0, f.jsx)(j, {
                                children: e
                            }), (0, f.jsx)(k, {
                                children: t
                            })]
                        })
                    })
                },
                w = (0, c.Ay)(u.P.div)(i || (i = (0, d.A)(["\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.7);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n"]))),
                v = (0, c.Ay)(u.P.div)(a || (a = (0, d.A)(["\n  position: relative;\n  max-width: 1100px;\n  width: 90%;\n  border: 1px solid black;\n  background: linear-gradient(225deg, #00123a90, rgba(0, 0, 0, 0.5));\n  backdrop-filter: blur(10px);\n  border-radius: 50px;\n  padding: 2.5rem;\n  color: white;\n  text-align: center;\n\n  @media (max-width: 480px){\n    padding: 1rem;\n    margin: 0 1rem 0 1rem;\n  }\n"]))),
                j = c.Ay.h2(o || (o = (0, d.A)(["\n  margin-top: 0;\n  font-size: 40px;\n  margin-bottom: 1rem;\n\n  @media (max-width: 480px) {\n    font-size: 24px;\n  }\n"]))),
                k = c.Ay.p(r || (r = (0, d.A)(["\n  margin-bottom: 0;\n  font-size: 20px;\n  line-height: 1.6;\n\n  @media (max-width: 480px) {\n    font-size: 15px;\n    line-height: 1.2;\n  }\n"]))),
                I = c.Ay.button(s || (s = (0, d.A)(["\n  position: absolute;\n  top: 15px;\n  right: 20px;\n  background: none;\n  border: none;\n  color: white;\n  font-size: 2rem;\n  cursor: pointer;\n  line-height: 1;\n\n  &:hover {\n    opacity: 0.7;\n  }\n"])));
            var S, C, T, N, M, R;
            const W = {
                    hidden: {
                        opacity: 0
                    },
                    visible: {
                        opacity: 1
                    }
                },
                E = {
                    hidden: {
                        y: "-50px",
                        opacity: 0
                    },
                    visible: {
                        y: "0",
                        opacity: 1,
                        transition: {
                            duration: .3,
                            ease: "easeOut"
                        }
                    }
                },
                U = n => {
                    let {
                        title: e,
                        agenda: t,
                        content: i,
                        onClose: a
                    } = n;
                    return (0, f.jsx)(G, {
                        onClick: a,
                        variants: W,
                        initial: "hidden",
                        animate: "visible",
                        exit: "hidden",
                        children: (0, f.jsxs)(z, {
                            onClick: n => n.stopPropagation(),
                            variants: E,
                            children: [(0, f.jsx)(P, {
                                onClick: a,
                                children: "\xd7"
                            }), (0, f.jsx)(F, {
                                children: e
                            }), (0, f.jsx)(L, {
                                children: i
                            }), (0, f.jsx)("hr", {}), (0, f.jsx)(F, {
                                children: "Agenda"
                            }), (0, f.jsx)(L, {
                                children: t
                            })]
                        })
                    })
                },
                G = (0, c.Ay)(u.P.div)(S || (S = (0, d.A)(["\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.7);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n"]))),
                z = (0, c.Ay)(u.P.div)(C || (C = (0, d.A)(["\n  position: relative;\n  max-width: 1100px;\n  width: 55%;\n  border: 1px solid black;\n  background: linear-gradient(225deg, #00123a90, rgba(0, 0, 0, 0.5));\n  backdrop-filter: blur(10px);\n  border-radius: 50px;\n  padding: 2.5rem;\n  color: white;\n  text-align: center;\n\n  @media (max-width: 480px){\n    padding: 1rem;\n    margin: 0 1rem 0 1rem;\n  }\n"]))),
                F = c.Ay.h2(T || (T = (0, d.A)(["\n  margin-top: 0;\n  font-size: 40px;\n  margin-bottom: 0.2rem;\n\n  @media (max-width: 480px) {\n    font-size: 24px;\n  }\n"]))),
                L = c.Ay.p(N || (N = (0, d.A)(["\n  margin-bottom: 0;\n  margin-top: 0.2rem;\n  font-size: 20px;\n  line-height: 1.6;\n\n  @media (max-width: 480px) {\n    font-size: 12px;\n    line-height: 1.2;\n  }\n"]))),
                P = c.Ay.button(M || (M = (0, d.A)(["\n  position: absolute;\n  top: 15px;\n  right: 20px;\n  background: none;\n  border: none;\n  color: white;\n  font-size: 2rem;\n  cursor: pointer;\n  line-height: 1;\n\n  &:hover {\n    opacity: 0.7;\n  }\n"])));
            c.Ay.button(R || (R = (0, d.A)(["\n    padding: 1rem;\n    margin-top: 1rem;\n    background: none;\n    color: white;\n    font-size: 20px;\n    border: 2px solid white;\n\n    &:hover {\n        cursor: pointer;\n    }\n\n    @media (max-width: 480px) {\n      font-size: 14px;\n      padding: 0.6rem;\n    }\n"])));
            var D, B, O, V, q, H, Y;
            const X = {
                    hidden: {
                        opacity: 0
                    },
                    visible: {
                        opacity: 1
                    }
                },
                Z = {
                    hidden: {
                        y: "-50px",
                        opacity: 0
                    },
                    visible: {
                        y: "0",
                        opacity: 1,
                        transition: {
                            duration: .3,
                            ease: "easeOut"
                        }
                    }
                },
                K = n => {
                    let {
                        title: e,
                        content: t,
                        onClose: i
                    } = n;
                    return (0, f.jsx)(Q, {
                        onClick: i,
                        variants: X,
                        initial: "hidden",
                        animate: "visible",
                        exit: "hidden",
                        children: (0, f.jsxs)(J, {
                            onClick: n => n.stopPropagation(),
                            variants: Z,
                            children: [(0, f.jsx)(tn, {
                                onClick: i,
                                children: "\xd7"
                            }), (0, f.jsx)(_, {
                                children: e
                            }), (0, f.jsx)($, {
                                children: t
                            }), (0, f.jsxs)(nn, {
                                children: [(0, f.jsxs)(en, {
                                    children: [(0, f.jsx)("h2", {
                                        children: "Pratyush Dugar"
                                    }), (0, f.jsx)("h2", {
                                        children: "Advisory Board"
                                    })]
                                }), (0, f.jsxs)(en, {
                                    children: [(0, f.jsx)("h2", {
                                        children: "Adam Mamode"
                                    }), (0, f.jsx)("h2", {
                                        children: "Advisory Board"
                                    })]
                                }), (0, f.jsxs)(en, {
                                    children: [(0, f.jsx)("h2", {
                                        children: "Kritika Kumari"
                                    }), (0, f.jsx)("h2", {
                                        children: "Secretary General"
                                    })]
                                })]
                            })]
                        })
                    })
                },
                Q = (0, c.Ay)(u.P.div)(D || (D = (0, d.A)(["\n  position: fixed;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.7);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 1000;\n"]))),
                J = (0, c.Ay)(u.P.div)(B || (B = (0, d.A)(["\n  position: relative;\n  max-width: 1100px;\n  width: 90%;\n  border: 1px solid black;\n  background: linear-gradient(225deg, #00123a90, rgba(0, 0, 0, 0.5));\n  backdrop-filter: blur(10px);\n  border-radius: 50px;\n  padding: 2.5rem;\n  color: white;\n  text-align: center;\n\n  @media (max-width: 1024px){\n    padding: 1.5rem;\n    margin: 1rem 2rem;\n  }\n\n  @media (max-width: 480px){\n    padding: 0.5rem;\n    margin: 0rem 1rem;\n  }\n"]))),
                _ = c.Ay.h2(O || (O = (0, d.A)(["\n  margin-top: 0;\n  font-size: 40px;\n  margin-bottom: 1rem;\n\n  @media (max-width: 480px) {\n    font-size: 24px;\n  }\n"]))),
                $ = c.Ay.p(V || (V = (0, d.A)(["\n  margin-bottom: 0;\n  font-size: 20px;\n  line-height: 1.6;\n\n  @media (max-width: 1024px) {\n    font-size: 17px;\n    line-height: 1.4;\n  }\n\n  @media (max-width: 480px) {\n    font-size: 12px;\n    line-height: 1.2;\n  }\n"]))),
                nn = c.Ay.div(q || (q = (0, d.A)(["\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n\n"]))),
                en = c.Ay.div(H || (H = (0, d.A)(["\n    display: flex;\n    margin-top: 1rem;\n    flex-direction: column;\n    justify-content: center;\n    align-items: center;\n\n    h2 {\n      font-size: 20px;\n      margin: 5px;\n\n\n      @media (max-width: 1024px) {\n        font-size: 17px;\n        font-weight: 500;\n        line-height: 1.2;\n      }\n      \n      @media (max-width: 480px) {\n        font-size: 12px;\n        font-weight: 200;\n        line-height: 1.2;\n      }\n    }\n"]))),
                tn = c.Ay.button(Y || (Y = (0, d.A)(["\n  position: absolute;\n  top: 15px;\n  right: 20px;\n  background: none;\n  border: none;\n  color: white;\n  font-size: 2rem;\n  cursor: pointer;\n  line-height: 1;\n\n  &:hover {\n    opacity: 0.7;\n  }\n"]))),
                an = t.p + "static/media/twmun_logo.0183459d47178720706d.png",
                on = t.p + "static/media/mun_bg.3dde282ec17262567acd.png",
                rn = t.p + "static/media/mun_bg2.a8a5f54ddbf722305bee.png",
                sn = t.p + "static/media/Flagship.6c708aa07f00ef63106c.png",
                dn = t.p + "static/media/IPC.66e420e2a57cb4012d76.png",
                ln = t.p + "static/media/UNHCR.8e559ae8a2fbc474008e.png",
                cn = t.p + "static/media/UNEP.243fb9731e603351beeb.png",
                mn = t.p + "static/media/UNCSW.1296e134a8f98cbd7b2c.png",
                hn = t.p + "static/media/UNSC.9b929d67821e313ae2b7.png",
                pn = t.p + "static/media/LokSabha.036501c5e53377e86e92.png",
                gn = t.p + "static/media/ECOFIN.55e7afaad5ef1acc02ee.png",
                xn = t.p + "static/media/DISEC.c62863d917d58bd887ed.png",
                un = t.p + "static/media/COPUOS.6bf58a590a199c9fcff9.png",
                fn = t.p + "static/media/FIA.86f05957d4661e904a5c.png";
            var bn, yn, An, wn, vn, jn, kn, In, Sn, Cn, Tn, Nn, Mn, Rn, Wn, En, Un, Gn, zn, Fn, Ln, Pn, Dn, Bn, On, Vn, qn;
            const Hn = [{
                    n: "UNHCR",
                    i: ln
                }, {
                    n: "UNEP",
                    i: cn
                }, {
                    n: "UNCSW",
                    i: mn
                }, {
                    n: "DISEC",
                    i: xn
                }, {
                    n: "UNCSTD",
                    i: t.p + "static/media/UNCSTD.0a0815bd52a373944741.png"
                }, {
                    n: "COPUOS",
                    i: un
                }, {
                    n: "FIA",
                    i: fn
                }],
                Yn = [{
                    n: "UNSC",
                    i: hn
                }, {
                    n: "ECOFIN",
                    i: gn
                }, {
                    n: "LOKSABHA",
                    i: pn
                }, {
                    n: "IPC",
                    i: dn
                }, {
                    n: "FLAGSHIP",
                    i: sn
                }],
                Xn = [{
                    q: "What is Model United Nations?",
                    a: "Model United Nations (also Model UN or MUN) is an academic simulation of the United Nations that aims to educate and encourage participants to discuss about major issues concerning the world, topics in international relations, diplomacy and the United Nations agenda."
                }, {
                    q: "What are the dates of Techfest World MUN?",
                    a: "Techfest World MUN, IIT Bombay, is a two-day conference and will be held during Techfest 2025 from the 23rd to the 24th of December, 2025."
                }, {
                    q: "Who can register for TWMUN, IIT Bombay?",
                    a: "All students with a valid ID card of their high school or college can register for TWMUN, IIT Bombay. However, exceptional cases are sometimes made for recent graduates."
                }, {
                    q: "What awards will be provided at TWMUN 2025?",
                    a: "The awards will be presented at the discretion of the chairs of each committee and will include Best Delegate and High Commendations. A Best Delegation award will also be provided."
                }, {
                    q: "What is a delegation?",
                    a: "To qualify as a delegation, a group must consist of six or more participants applying together. This group can represent an institution, either a school or a college, or it can be a non-institutional team."
                }, {
                    q: "What are the changes in the Delegation Policy this year?",
                    a: "To ensure inviolability and in the best interest of everyone attending the conference, all private delegations must now be approved by Techfest organizers. A key requirement for this approval is a letter of support from the delegation's educational institution, which validates their participation and affiliation."
                }, {
                    q: "When will the study guides be released?",
                    a: "The study guides will be released approximately one month before the conference."
                }, {
                    q: "What is a Flagship Committee?",
                    a: "The Flagship committee of Techfest WorldMUN always has a unique agenda. The excellent quality of debate and expertise of the chairs make it a great learning experience."
                }, {
                    q: "I am a first-time MUNner. What should I expect?",
                    a: "An intellectual challenge! Follow basic steps, which include reading your study guides, being well prepared for your agendas, and being ready to speak during the conference. Take multiple opportunities and participate during the moderated and unmoderated caucus. Focus on managing your country's interests and speaking clearly."
                }, {
                    q: "What is the dress code for Techfest World MUN 2025?",
                    a: "The Dress Code for Techfest World MUN 2025 is \n        Day 1: Indian formals,\n        Day 2: Western formals"
                }, {
                    q: "What is the venue?",
                    a: "Techfest World Model United Nations will be held on the campus of IIT Bombay."
                }, {
                    q: "Will there be accommodation provided at IIT Bombay campus?",
                    a: "Accommodation will be provided at IIT Bombay, at an additional cost. You can  find all details on Techfest's official website."
                }],
                Zn = [{
                    title: "About TWMUN",
                    content: "Techfest World Model United Nations is finally back offline,\n    on the grounds of IIT Bombay. It acts as a benchmark platform for advanced\n    debate on the social, political and economic facets of the world at large.\n    Through its forum of excellence, Techfest World Model United Nations has\n    created an unparalleled legacy of robust debate involving members of the\n    youth from across the world. This year, Techfest World Model United Nations\n    promises to be bigger, bolder and better."
                }, {
                    title: "About Techfest",
                    content: "Techfest is the Annual Science and Technology Festival of IIT Bombay,\n     initiated in 1998 with a mission to promote technology, scientific thinking,\n    and innovation. Now in its 26th Edition, Techfest has grown to be Asia's\n    Largest Science & Technology Festival with an astounding annual footfall of\n    1.75+ lakh, and an extensive network of over 3000 colleges, including more\n    than 500 international universities. With a plethora of workshops, competitions,\n    lectures, conferences, exhibitions, performances, concerts and various other events,\n    Techfest is not just a college festival, it is an experience that you will cherish\n    forever!"
                }, {
                    title: "Welcome Letter",
                    content: "Model United Nations (MUN) conferences are more than just competitive events; they're \n    vital forums that connect us to our potential for change. While the initial draw might be the \n    allure of representing a country and solving a global problem, the true value of MUNs lies in \n    their lasting impact. After years of experience, we've found that these events cultivate \n    essential skills like diplomacy, courtesy, and collaboration. They create a space where \n    students can voice their concerns without hindrance, fostering a culture of mutual respect and \n    understanding. This focus on growth is at the heart of Techfest World Model United Nations \n    2025. We've adopted an inclusive approach to learning, ensuring that every participant feels \n    empowered. Our Secretariat and the unparalleled Executive Board are dedicated to providing \n    an experience where you will leave with far more knowledge and a network of valuable \n    connections. The friendships and insights gained at a conference like this are a far more \n    permanent mark than any award.\n"
                }],
                Kn = [{
                    title: "UNHCR",
                    content: "",
                    agenda: "Reviewing the Principle of Non-Refoulement in light of Migration Discourses."
                }, {
                    title: "UNEP",
                    content: "",
                    agenda: "Reevaluating Measures for the Sustainable Use and Protection of Global Freshwater Resources."
                }, {
                    title: "UNCSW",
                    content: "",
                    agenda: "Discussing the Opportunities and Impact of Women's Participation in STEM Fields."
                }, {
                    title: "DISEC",
                    content: "",
                    agenda: "Deliberating on the Impact of Improvised Devices on Contemporary Conflicts."
                }, {
                    title: "UNCSTD",
                    content: "",
                    agenda: "Assessing Regulatory Strategies for Gene Modification Techniques."
                }, {
                    title: "COPUOS",
                    content: "",
                    agenda: "Developing Policies to Govern Privatisation of Space Tourism."
                }, {
                    title: "FIA",
                    content: "",
                    agenda: "Evaluating Possible Revisions to the Formula 1 Calendar."
                }, {
                    title: "UNSC",
                    content: "",
                    agenda: "Addressing the Conflict in Myanmar and Its Impact on Regional Stability."
                }, {
                    title: "ECOFIN",
                    content: "",
                    agenda: "Reviewing the Global Sovereign Debt Architecture and its Implications on Financial Stability."
                }, {
                    title: "LOKSABHA",
                    content: "",
                    agenda: "Reassessing Electoral Laws and Procedures to Uphold Electoral Integrity."
                }, {
                    title: "IPC",
                    content: "",
                    agenda: "Journalism & Photography"
                }, {
                    title: "FLAGSHIP",
                    content: "",
                    agenda: "At this summit, delegates will discuss multifaceted issues, prioritizing solving the problems in the present to safeguard the future. More details to roll out soon!"
                }],
                Qn = [{
                    position: "ADVISORY BOARD",
                    name: "Pratyush Dugar",
                    mail: "",
                    number: "+91 77385 71273"
                }, {
                    position: "ADVISORY BOARD",
                    name: "Adam Mamode",
                    mail: "",
                    number: "+44 77657 58440"
                }, {
                    position: "DIRECTOR GENERAL",
                    name: "Himanshi Garg",
                    mail: "",
                    number: "+91 80007 87496"
                }, {
                    position: "SECRETARY GENERAL",
                    name: "Kritika Kumari",
                    mail: "",
                    number: "+91 99692 73428"
                }, {
                    position: "DEPUTY SECRETARY GENERAL",
                    name: "Khush Trivedi",
                    mail: "",
                    number: "+91 96999 78484"
                }, {
                    position: "CHARGE D'AFFAIRES",
                    name: "Aiden Juneja",
                    mail: "",
                    number: "+91 95600 46431"
                }, {
                    position: "CHIEF INFORMATION OFFICER",
                    name: "Reyani Panchel",
                    mail: "",
                    number: " "
                }, {
                    position: "CHIEF OF STAFF",
                    name: "Purab Shah",
                    mail: "",
                    number: "+91 77100 37754"
                }, {
                    position: "DIRECTOR OF COMMUNICATIONS",
                    name: "Aasritha Rudararju",
                    mail: "",
                    number: " "
                }, {
                    position: "LIAISON OFFICER",
                    name: "Anay Kulkarni",
                    mail: "",
                    number: " "
                }, {
                    position: "USG PR",
                    name: "Harsh Thakkar",
                    mail: "",
                    number: " "
                }, {
                    position: "USG RESEARCH",
                    name: "Manan Mehta",
                    mail: "",
                    number: " "
                }, {
                    position: "USG RESEARCH",
                    name: "Suzanne Khan",
                    mail: "",
                    number: " "
                }, {
                    position: "USG DESIGN",
                    name: "Kshitij Jhalak",
                    mail: "",
                    number: " "
                }, {
                    position: "USG DESIGN",
                    name: "Pranshu Sinha",
                    mail: "",
                    number: " "
                }, {
                    position: "USG TECHNOLOGY",
                    name: "Aayush Kapoor",
                    mail: "",
                    number: " "
                }],
                Jn = [{
                    title: "Delegate Registrations",
                    content: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.\n               Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,\n                when an unknown printer took a galley of type and scrambled it to make\n                 a type specimen book. It has survived not only five centuries",
                    link: "https://forms.gle/mHww3MFBZqU1AARv7"
                }, {
                    title: "Delegation Registrations",
                    content: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.\n               Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,\n                when an unknown printer took a galley of type and scrambled it to make\n                 a type specimen book. It has survived not only five centuries",
                    link: "https://forms.gle/3UogyGe7Zawkx1W96"
                }, {
                    title: "Non-Institutional Delegation",
                    content: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.\n               Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,\n                when an unknown printer took a galley of type and scrambled it to make\n                 a type specimen book. It has survived not only five centuries",
                    link: "https://forms.gle/jWXfpaUWXAm9xEuH7"
                }, {
                    title: "Study Guides",
                    content: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.\n               Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,\n                when an unknown printer took a galley of type and scrambled it to make\n                 a type specimen book. It has survived not only five centuries",
                    link: ""
                }],
                _n = n => {
                    let {
                        q: e,
                        a: t,
                        index: i,
                        openIndex: a,
                        setOpenIndex: o
                    } = n;
                    const r = i === a;
                    return (0, f.jsxs)(ye, {
                        isOpen: r,
                        children: [(0, f.jsxs)("h4", {
                            onClick: () => {
                                o(r ? null : i)
                            },
                            children: [r ? "-" : "+", " ", e]
                        }), (0, f.jsx)("p", {
                            children: t
                        })]
                    })
                },
                $n = n => {
                    let {
                        position: e,
                        name: t,
                        mail: i,
                        number: a
                    } = n;
                    return (0, f.jsx)(we, {
                        children: (0, f.jsx)(ve, {
                            children: (0, f.jsxs)(je, {
                                children: [(0, f.jsx)("h1", {
                                    children: e
                                }), (0, f.jsx)("h2", {
                                    children: t
                                }), (0, f.jsx)("p", {
                                    children: i
                                }), (0, f.jsx)("p", {
                                    children: a
                                })]
                            })
                        })
                    })
                };
            const ne = function() {
                    const [n, e] = (0, l.useState)(0), [t, i] = (0, l.useState)(!0), [a, o] = (0, l.useState)(null), [r, s] = (0, l.useState)(null), [d, c] = (0, l.useState)(0), u = Jn[d], b = (0, l.useRef)(null);
                    (0, l.useEffect)((() => (a && (document.body.style.overflow = "hidden"), () => {
                        document.body.style.overflow = "unset"
                    })), [a]), (0, l.useEffect)((() => (r && (document.body.style.overflow = "hidden"), () => {
                        document.body.style.overflow = "unset"
                    })), [r]);
                    const y = n => {
                            o(n)
                        },
                        w = () => {
                            o(null)
                        },
                        v = n => {
                            s(n)
                        };
                    return (0, f.jsx)(f.Fragment, {
                        children: (0, f.jsxs)(ee, {
                            children: [(0, f.jsxs)(te, {
                                children: [(0, f.jsxs)(ie, {
                                    children: [(0, f.jsx)("img", {
                                        src: an,
                                        alt: "Techfest World Mun Logo"
                                    }), (0, f.jsx)("h1", {
                                        children: "TECHFEST WORLD MUN"
                                    }), (0, f.jsx)("p", {
                                        children: "Nexus For Change"
                                    })]
                                }), (0, f.jsx)(ae, {
                                    onClick: () => {
                                        if (b.current) {
                                            const n = .2 * -window.innerHeight,
                                                e = b.current.getBoundingClientRect().top + window.scrollY + n;
                                            window.scrollTo({
                                                top: e,
                                                behavior: "smooth"
                                            })
                                        }
                                    },
                                    children: "Register Now"
                                })]
                            }), (0, f.jsxs)(oe, {
                                children: [(0, f.jsx)(m.N, {
                                    children: a && "Welcome Letter" !== a.title && (0, f.jsx)(A, {
                                        onClose: w,
                                        title: a.title,
                                        content: a.content
                                    }, "my_popup")
                                }), (0, f.jsx)(m.N, {
                                    children: a && "Welcome Letter" === a.title && (0, f.jsx)(K, {
                                        onClose: w,
                                        title: a.title,
                                        content: a.content
                                    }, "my_popup")
                                }), (0, f.jsx)(re, {
                                    children: "About Us"
                                }), (0, f.jsxs)(se, {
                                    children: [(0, f.jsxs)(de, {
                                        children: [(0, f.jsx)(le, {
                                            onClick: () => y(Zn[0]),
                                            children: (0, f.jsx)("img", {
                                                src: an,
                                                alt: "TWMun Logo",
                                                style: {
                                                    width: "80%"
                                                }
                                            })
                                        }), (0, f.jsx)(ce, {
                                            children: "TWMUN"
                                        })]
                                    }), (0, f.jsxs)(de, {
                                        children: [(0, f.jsx)(le, {
                                            onClick: () => y(Zn[1]),
                                            children: (0, f.jsx)("img", {
                                                className: "tflogo",
                                                src: "data:image/png;base64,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",
                                                alt: "Techfest Logo"
                                            })
                                        }), (0, f.jsx)(ce, {
                                            children: "Techfest"
                                        })]
                                    }), (0, f.jsxs)(de, {
                                        children: [(0, f.jsx)(le, {
                                            onClick: () => y(Zn[2]),
                                            children: (0, f.jsx)(h.lSi, {
                                                className: "welcomemail",
                                                color: "white",
                                                size: "9rem"
                                            })
                                        }), (0, f.jsx)(ce, {
                                            children: "Welcome Letter"
                                        })]
                                    })]
                                })]
                            }), (0, f.jsx)(me, {
                                bgImage: rn,
                                children: (0, f.jsxs)(he, {
                                    children: [(0, f.jsx)(m.N, {
                                        children: r && (0, f.jsx)(U, {
                                            onClose: () => {
                                                s(null)
                                            },
                                            title: r.title,
                                            agenda: r.agenda,
                                            content: r.content
                                        })
                                    }), (0, f.jsx)(re, {
                                        children: "Committees"
                                    }), (0, f.jsx)(re, {
                                        children: "School"
                                    }), (0, f.jsx)(pe, {
                                        children: Hn.map((n => (0, f.jsx)(ge, {
                                            onClick: () => v(Kn[Kn.findIndex((e => e.title === n.n))]),
                                            children: (0, f.jsx)("img", {
                                                src: n.i,
                                                alt: "".concat(n.n, " logo")
                                            })
                                        }, n.n)))
                                    }), (0, f.jsx)(re, {
                                        children: "College"
                                    }), (0, f.jsx)(pe, {
                                        children: Yn.map((n => (0, f.jsx)(ge, {
                                            onClick: () => v(Kn[Kn.findIndex((e => e.title === n.n))]),
                                            children: (0, f.jsx)("img", {
                                                src: n.i,
                                                alt: "".concat(n.n, " logo")
                                            })
                                        }, n.n)))
                                    })]
                                })
                            }), (0, f.jsx)("div", {
                                ref: b,
                                children: (0, f.jsxs)(xe, {
                                    children: [(0, f.jsx)(re, {
                                        children: "REGISTRATION"
                                    }), (0, f.jsx)(ue, {
                                        children: Jn.map(((n, e) => (0, f.jsx)("button", {
                                            className: e === d ? "active" : "",
                                            onClick: () => c(e),
                                            children: n.title
                                        }, n.title)))
                                    }), (0, f.jsx)(fe, {
                                        children: (0, f.jsx)("h1", {
                                            children: u.title
                                        })
                                    }), "Study Guides" !== u.title ? (0, f.jsx)(ae, {
                                        onClick: () => {
                                            window.open(u.link, "_blank")
                                        },
                                        children: "Register Now"
                                    }) : (0, f.jsx)("h2", {
                                        children: "Coming Soon..."
                                    })]
                                })
                            }), (0, f.jsx)(me, {
                                bgImage: on,
                                children: (0, f.jsxs)(he, {
                                    children: [(0, f.jsx)(re, {
                                        children: "Frequently Asked Questions"
                                    }), (0, f.jsx)(be, {
                                        children: Xn.map(((t, i) => (0, f.jsx)(_n, {
                                            index: i,
                                            openIndex: n,
                                            setOpenIndex: e,
                                            q: t.q,
                                            a: t.a
                                        }, i)))
                                    })]
                                })
                            }), (0, f.jsx)(me, {
                                bgImage: on,
                                children: (0, f.jsxs)(he, {
                                    className: "secry",
                                    children: [(0, f.jsx)(re, {
                                        children: "Secreterait"
                                    }), (0, f.jsx)(Ae, {
                                        children: Qn.map((n => (0, f.jsx)($n, {
                                            position: n.position,
                                            name: n.name,
                                            mail: n.mail,
                                            number: n.number
                                        }, n.name)))
                                    })]
                                })
                            }), (0, f.jsxs)(ke, {
                                children: [(0, f.jsx)("h2", {
                                    children: "Contact Us"
                                }), (0, f.jsxs)(Ie, {
                                    children: [(0, f.jsxs)(Se, {
                                        children: [(0, f.jsx)(g.sIY, {
                                            size: "1.5rem"
                                        }), (0, f.jsx)(Ce, {
                                            children: "Techfest Office Students' Activity Center IIT Bombay, Powai, Mumbai Maharashtra, India - 400076"
                                        })]
                                    }), (0, f.jsxs)(Se, {
                                        children: [(0, f.jsx)(p.dRU, {
                                            size: "1.5rem"
                                        }), (0, f.jsxs)(Ce, {
                                            children: ["Get in touch with the Secretariat", (0, f.jsx)("br", {}), (0, f.jsx)("br", {}), "Contact: +91 77100 37754", (0, f.jsx)("br", {}), "Contact: +91 96999 78484"]
                                        })]
                                    }), (0, f.jsxs)(Se, {
                                        children: [(0, f.jsx)(x.BLQ, {
                                            size: "1.5rem"
                                        }), (0, f.jsx)(Ce, {
                                            children: "mun@techfest.org"
                                        })]
                                    })]
                                })]
                            })]
                        })
                    })
                },
                ee = c.Ay.div(bn || (bn = (0, d.A)(["\n    text-align: center;\n    overflow-x: hidden;\n"]))),
                te = c.Ay.header(yn || (yn = (0, d.A)(["\n    background-color: #00123a;\n    padding: 10rem 1rem;\n    color: white;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n\n    @media (max-width: 768px) {\n        padding: 6rem 1rem;\n    }\n"]))),
                ie = c.Ay.div(An || (An = (0, d.A)(["\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n\n    img {\n        width: 20%;\n        height: auto;\n        margin-bottom: 1rem;\n    }\n\n    h1 {\n        font-size: 3.5rem;\n        margin: 0.5rem 0 0.2rem 0;\n        font-weight: 700;\n    }\n\n    p {\n        margin-top: 1rem;\n        margin-bottom: 0.8rem;\n        font-size: 2rem;\n        font-style: italic;\n        font-weight: 600;\n        letter-spacing: 1px;\n    }\n\n    @media (max-width: 768px) {\n        img {\n            width: 35%;\n        }\n        h1 {\n            font-size: 2.5rem;\n        }\n        p {\n            font-size: 1.5rem;\n        }\n    }\n\n    @media (max-width: 480px) {\n        img {\n            width: 50%;\n        }\n        h1 {\n            font-size: 2rem;\n        }\n        p {\n            font-size: 1.2rem;\n        }\n    }\n"]))),
                ae = c.Ay.button(wn || (wn = (0, d.A)(["\n    background-color: #198b91;\n    color: white;\n    border: none;\n    padding: 0.6rem 4rem;\n    font-size: 1.5rem;\n    cursor: pointer;\n    transition: background-color 0.3s ease;\n    text-transform: uppercase;\n\n    &:hover {\n        background-color: #198b9191;\n    }\n\n    @media (max-width: 480px) {\n        font-size: 1.2rem;\n        padding: 0.6rem 2.5rem;\n    }\n"]))),
                oe = c.Ay.section(vn || (vn = (0, d.A)(["\n    padding: 5rem 2rem 12rem 0;\n    background-color: ", ";\n\n    @media (max-width: 768px) {\n        padding: 4rem 1rem 8rem;\n    }\n"])), (n => n.bgColor || "#F7EBCD")),
                re = c.Ay.h1(jn || (jn = (0, d.A)(['\n    font-size: 2rem;\n    color: #0c2340;\n    margin-bottom: 3rem;\n    text-transform: uppercase;\n    letter-spacing: 2px;\n    position: relative;\n\n    &::after {\n        content: "";\n        display: block;\n        width: 60px;\n        height: 3px;\n        background-color: #198b91;\n        margin: 0.5rem auto 0;\n    }\n\n    @media (max-width: 480px) {\n        font-size: 1.8rem;\n    }\n']))),
                se = c.Ay.div(kn || (kn = (0, d.A)(["\n    display: flex;\n    justify-content: center;\n    gap: 10rem;\n    flex-wrap: wrap;\n\n    @media (max-width: 1024px) {\n        gap: 5rem;\n    }\n\n    @media (max-width: 768px) {\n        flex-direction: column;\n        align-items: center;\n        gap: 4rem;\n    }\n"]))),
                de = c.Ay.div(In || (In = (0, d.A)(["\n    display: flex;\n    flex-direction: column;\n    justify-content: center;\n    align-items: center;\n"]))),
                le = c.Ay.div(Sn || (Sn = (0, d.A)(["\n    width: 220px;\n    height: 220px;\n    border-radius: 50%;\n    background: radial-gradient(circle, #0032a0, #00123a);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);\n\n    &:hover {\n        cursor: pointer;\n        transform: scale(1.2);\n        transition: transform 0.5s ease-in-out;\n    }\n    transition: transform 0.5s ease-in-out;\n\n    @media (max-width: 480px) {\n        width: 180px; // Smaller circles\n        height: 180px;\n        .tflogo {\n            width: 60%;\n        }\n        svg {\n            width: 6rem;\n            height: 6rem;\n        }\n    }\n"]))),
                ce = c.Ay.div(Cn || (Cn = (0, d.A)(["\n    font-size: 2rem;\n    margin-top: 2rem;\n\n    @media (max-width: 480px) {\n        font-size: 1.7rem;\n    }\n"]))),
                me = c.Ay.div(Tn || (Tn = (0, d.A)(["\n    padding: 5rem 1rem;\n    position: relative;\n    background-size: cover;\n    background-position: center;\n    background-attachment: fixed;\n    background-image: url(", ');\n    color: white;\n\n    &::before {\n        content: "";\n        position: absolute;\n        top: 0;\n        left: 0;\n        right: 0;\n        bottom: 0;\n        background-color: rgba(0, 0, 0, 0.4);\n        backdrop-filter: blur(2px);\n    }\n'])), (n => n.bgImage)),
                he = c.Ay.div(Nn || (Nn = (0, d.A)(["\n    position: relative;\n    z-index: 1;\n    background-color: #f7ebcdb3;\n    max-width: 900px;\n    margin: 15rem auto 0 auto;\n    padding: 3rem 2rem;\n    border-radius: 10px;\n    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);\n\n    &.secry {\n        margin: 0 auto;\n    }\n\n    @media (max-width: 768px) {\n        margin: 5rem auto 0;\n        padding: 2rem 1rem;\n    }\n"]))),
                pe = c.Ay.div(Mn || (Mn = (0, d.A)(["\n    display: flex;\n    flex-direction: row;\n    justify-content: center;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 3rem;\n\n    @media (max-width: 768px) {\n        grid-template-columns: repeat(2, 1fr);\n        gap: 2rem;\n    }\n    @media (max-width: 480px) {\n        grid-template-columns: repeat(2, 1fr);\n        padding: 0;\n        gap: 1.5rem;\n    }\n"]))),
                ge = c.Ay.div(Rn || (Rn = (0, d.A)(["\n    width: 12vw;\n    min-width: 150px;\n    height: auto;\n    color: white;\n    border-radius: 8px;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    transition: transform 0.3s ease, box-shadow 0.3s ease;\n\n    @media (max-width: 1024px) {\n        width: 17vw;\n    }\n\n    img {\n        width: 100%;\n        height: 100%;\n        margin-bottom: 10px;\n    }\n\n    &:hover {\n        transform: scale(1.2);\n        cursor: pointer;\n    }\n"]))),
                xe = (0, c.Ay)(oe)(Wn || (Wn = (0, d.A)(["\n    display: flex;\n    flex-direction: column;\n    background-color: #f7ebcd;\n    justify-content: space-around;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 2rem;\n\n    h3 {\n        font-size: 1.8rem;\n        color: #00123a;\n        margin-bottom: 1rem;\n    }\n\n    @media (max-width: 480px) {\n        gap: 1rem;\n    }\n"]))),
                ue = c.Ay.div(En || (En = (0, d.A)(["\n    text-align: center;\n    display: flex;\n    gap: 4rem;\n    border-bottom: 1px solid black;\n    position: relative;\n\n    button {\n        display: block;\n        color: #1e3a8a;\n        text-decoration: none;\n        font-weight: bold;\n        font-size: 1rem;\n        border: none;\n        background: none;\n        cursor: pointer;\n        padding: 0.5rem 1rem;\n        z-index: 1;\n\n        &.active {\n            background-color: #f7ebcd;\n            border: 1px solid black;\n            border-bottom: 1px solid #f7ebcd;\n            margin-bottom: -1px;\n        }\n    }\n\n    @media (max-width: 768px) {\n        flex-direction: column;\n        gap: 1.5rem;\n        border: none;\n\n        button.active {\n            border: none;\n            margin-bottom: 0;\n            text-decoration: underline;\n        }\n    }\n"]))),
                fe = c.Ay.div(Un || (Un = (0, d.A)(["\n    max-width: 1000px;\n    padding: 0 1rem;\n"]))),
                be = c.Ay.div(Gn || (Gn = (0, d.A)(["\n    text-align: left;\n    color: #333;\n"]))),
                ye = c.Ay.div(zn || (zn = (0, d.A)(["\n    margin-bottom: 1.5rem;\n    border-bottom: 1px solid #ddd;\n    padding-bottom: 1.5rem;\n    display: grid;\n    grid-template-rows: auto ", ";\n    transition: grid-template-rows 0.35s ease-in-out;\n\n    &:last-child {\n        border-bottom: none;\n        padding-bottom: 0;\n    }\n\n    h4 {\n        font-size: 1.4rem;\n        color: #0c2340;\n        margin: 0 0 0.5rem 0;\n        cursor: pointer;\n    }\n\n    p {\n        font-size: 1.2rem;\n        color: black;\n        margin: 0;\n        line-height: 1.6;\n        overflow: hidden;\n    }\n\n    @media (max-width: 480px) {\n        h4 {\n            font-size: 1.2rem;\n        }\n        p {\n            font-size: 1rem;\n        }\n    }\n"])), (n => n.isOpen ? "1fr" : "0fr")),
                Ae = c.Ay.div(Fn || (Fn = (0, d.A)(["\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 1rem;\n    justify-items: center;\n    padding: 2rem 2rem;\n\n    @media (max-width: 768px) {\n        grid-template-columns: repeat(2, 1fr);\n        padding: 1rem;\n    }\n    @media (max-width: 480px) {\n        grid-template-columns: 1fr;\n        gap: 2rem;\n    }\n"]))),
                we = c.Ay.div(Ln || (Ln = (0, d.A)(["\n    height: 130px;\n    width: 95%;\n"]))),
                ve = c.Ay.div(Pn || (Pn = (0, d.A)(["\n    position: relative;\n    height: 100px;\n    color: white;\n    // border: 2px solid black;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: flex-end;\n    transition: height 0.3s ease, box-shadow 0.3s ease;\n\n    &:hover {\n        height: 120px;\n    }\n"]))),
                je = c.Ay.div(Dn || (Dn = (0, d.A)(["\n    position: absolute;\n    width: 100%;\n    background: linear-gradient(\n        to top,\n        #b7d7c8cc,\n        rgba(0, 0, 0, 0.4),\n        transparent\n    );\n\n    display: flex;\n    flex-direction: column;\n    justify-content: flex-end;\n    align-items: center;\n    text-align: center;\n    padding-bottom: 10px;\n\n    h1 {\n        font-size: 16px;\n        color: black;\n        margin: 0.5rem 0;\n\n        @media (max-width: 480px) {\n            font-size: 14px;\n        }\n    }\n\n    h2 {\n        text-shadow: 2px 2px 1px rgba(0, 0, 0);\n        margin: 0;\n\n        @media (max-width: 480px) {\n            font-size: 20px;\n        }\n    }\n\n    p {\n        color: black;\n        margin: 0;\n    }\n"]))),
                ke = c.Ay.div(Bn || (Bn = (0, d.A)(["\n    background-color: #00123a;\n    padding: 5rem 0;\n    color: white;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    padding-top: 3rem;\n    width: 100%;\n    height: 100%;\n\n    h2 {\n        font-size: 2rem;\n    }\n"]))),
                Ie = c.Ay.div(On || (On = (0, d.A)(["\n    display: flex;\n    justify-content: center;\n    gap: 8rem;\n    margin-top: 2rem;\n\n    @media (max-width: 1024px) {\n        gap: 3rem;\n    }\n\n    @media (max-width: 768px) {\n        flex-direction: column;\n        align-items: center;\n        gap: 3rem;\n    }\n"]))),
                Se = c.Ay.div(Vn || (Vn = (0, d.A)([""]))),
                Ce = c.Ay.p(qn || (qn = (0, d.A)(["\n    width: 300px;\n"])))
        }
    }
]);
//# sourceMappingURL=377.f2c14e0d.chunk.js.map