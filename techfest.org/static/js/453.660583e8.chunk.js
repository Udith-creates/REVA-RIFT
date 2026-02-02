"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
    [453], {
        81461: (A, e, i) => {
            i.r(e), i.d(e, {
                default: () => yA
            });
            var t = i(57528),
                a = i(65043),
                s = i(75030);
            const n = "Summit_landing__tlwfQ",
                c = "Summit_bgImage__m9vi7",
                r = "Summit_overlay__7DJ2M",
                l = "Summit_register__NyZ6R",
                d = "Summit_register2__b4BG-",
                m = "Summit_sponsorCarousel__rYFH3",
                o = "Summit_cardsContainer__IyXEI",
                p = "Summit_card__qdTML",
                I = "Summit_frame__T1nk9",
                u = "Summit_botWrapper__Whvxh",
                E = "Summit_bot__2O-h3",
                h = "Summit_rectangleWrapper__AXBHl",
                g = "Summit_rectangle__SxeCX",
                R = "Summit_botName__315YO",
                v = "Summit_description__WRFr1",
                f = "Summit_SummitContainer__f2Ht5",
                x = "Summit_desktopImages__IsDlq",
                S = "Summit_mobileCarouselRow__ecgJF",
                b = "Summit_mobileCarouselItem__D81HX",
                j = "Summit_mobileCarouselImg__ytkll",
                N = "Summit_genDet__NCpN4",
                B = "Summit_genCard__tVx96",
                C = "Summit_genImg__FRqhp",
                w = "Summit_genHeading__5IbLn",
                Q = "Summit_contact__0okoQ",
                y = "Summit_mobileCarouselHeading__BgOhM";
            var L = i(85921);
            const H = i.p + "static/media/gen1.a03860b94026f96b5aa14f3a51daffb1.svg";
            const P = i.p + "static/media/gen2.dc78875f0d465bb2cc2792d860dd65bb.svg";
            const D = i.p + "static/media/gen3.8a320fdba863e33c94b4d8c884cb8a81.svg";
            const V = i.p + "static/media/Summit.66887a8d02b9d470abad1adae07b4489.svg";
            var T = i(22555),
                O = i(70013),
                k = i(59570);
            const J = "Perks_container__duC+t",
                _ = "Perks_card__lfiyD",
                q = "Perks_open__CY2NC",
                U = "Perks_title__wYXy7",
                z = "Perks_contentWrapper__TFGNK",
                F = "Perks_content__0X3OJ",
                X = "Perks_mobile__n9NaN";
            var W = i(70579);
            const G = [{
                    title: "Event Passes and Certificate",
                    content: "Being a summit atendee grants you certificate from IIT Bombay and free access to all Techfest events like Lectures, Exhibitions, Tech Connect, Auto Expo, ESports,etc including the games and fun activities. You will be given a Techfest band that serves as an entry pass to all events. You will also receive priority access to the night events, such as Technoholix (Int\u2019l Artist performances), International Robowars, The Drone Light Show, Laser Show, etc."
                }, {
                    title: "Lunch",
                    content: "A lunch will be provided to all attendees of the International Summit.This is a fantastic opportunity to relax, enjoy a wide selection of cuisine, and interact with other corporates and attendees in a casual setting."
                }, {
                    title: "Corporate networking and Refreshments",
                    content: " The International Summit will feature interactive keynote sessions and insightful panel discussions. This setup provides an excellent environment for corporate networking, allowing you to directly engage and interact with leading professionals in your field. Refreshments will also be provided to all attendees throughout the event."
                }],
                K = A => ({
                    hidden: {
                        opacity: 0,
                        y: 200,
                        x: 0,
                        scale: .5
                    },
                    visible: {
                        opacity: 1,
                        y: 0,
                        x: 0 === A ? -80 : 2 === A ? 80 : 0,
                        scale: 1,
                        rotate: 0,
                        transition: {
                            type: "spring",
                            stiffness: 120,
                            damping: 15,
                            delay: .2 * A
                        }
                    }
                }),
                M = () => {
                    const [A, e] = (0, a.useState)(null), [i, t] = (0, a.useState)(!1), n = (0, a.useRef)(null), c = (0, O.W)(n, {
                        once: !0,
                        margin: "-100px"
                    });
                    (0, a.useEffect)((() => {
                        const A = () => t(window.innerWidth < 700);
                        return A(), window.addEventListener("resize", A), () => window.removeEventListener("resize", A)
                    }), []);
                    const r = t => {
                        e(i && A === t ? null : t)
                    };
                    return (0, W.jsx)("div", {
                        ref: n,
                        className: "".concat(J, " ").concat(i ? X : ""),
                        children: G.map(((t, a) => {
                            const n = i ? "div" : s.P.div;
                            return (0, W.jsxs)(n, (0, T.A)((0, T.A)((0, T.A)({
                                className: "".concat(_, " ").concat(A === a ? q : ""),
                                onMouseEnter: () => !i && r(a),
                                onMouseLeave: () => !i && e(null),
                                onClick: () => i && r(a)
                            }, !i && {
                                variants: K(a),
                                initial: "hidden",
                                animate: c ? "visible" : "hidden"
                            }), i && {
                                initial: !1,
                                animate: {}
                            }), {}, {
                                children: [(0, W.jsx)("h3", {
                                    className: U,
                                    children: t.title
                                }), (0, W.jsx)(k.N, {
                                    children: A === a && (0, W.jsx)(s.P.div, {
                                        className: z,
                                        initial: {
                                            height: 0,
                                            opacity: 0
                                        },
                                        animate: {
                                            height: "auto",
                                            opacity: 1
                                        },
                                        exit: {
                                            height: 0,
                                            opacity: 0
                                        },
                                        transition: {
                                            duration: .4,
                                            ease: "easeInOut"
                                        },
                                        children: (0, W.jsx)("p", {
                                            className: F,
                                            children: t.content
                                        })
                                    })
                                })]
                            }), a)
                        }))
                    })
                },
                Y = i.p + "static/media/idfc.59e18ae2f2c2c0a1f587.png",
                Z = i.p + "static/media/mini.60dcb5d10d31a2ca5be2.png";
            const $ = i.p + "static/media/JioFinance.d0587ba917ce6b359de7d14c7dc04785.svg",
                AA = i.p + "static/media/visava.e3b31916980648a9ba18.png",
                eA = i.p + "static/media/angelone.789b37c43e918c5f432a.webp",
                iA = i.p + "static/media/mobi.6f19ab5fa65cbcc29085.png";
            const tA = i.p + "static/media/ice.f8bbb7c0bd97ccf37d53839da48499fa.svg",
                aA = "Carousel_appWrapper__HaOJL",
                sA = "Carousel_container__HNCjg",
                nA = "Carousel_animateScroll__rihvv",
                cA = "Carousel_carouselViewport__moUoD",
                rA = "Carousel_carouselTrack__mTDZ9",
                lA = "Carousel_slide__0lePx",
                dA = "Carousel_slideImage__iKKyR",
                mA = "Carousel_fadeMask__NYRc3",
                oA = [Y, Z, $, AA, eA, "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAMCAgICAgMCAgIDAwMDBAYEBAQEBAgGBgUGCQgKCgkICQkKDA8MCgsOCwkJDRENDg8QEBEQCgwSExIQEw8QEBD/2wBDAQMDAwQDBAgEBAgQCwkLEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBD/wAARCADCAQMDASIAAhEBAxEB/8QAHQABAQACAwEBAQAAAAAAAAAAAAgGBwQFCQECA//EAE8QAAEDAwMCAgQGCg4LAQAAAAEAAgMEBQYHERIIITFBExQiUQkyV2FxlBYXGCMzUrTT1OEVGTU2QkNUc3SBgpGSsyU3R1NidYWTlaHR0v/EABsBAQADAQEBAQAAAAAAAAAAAAAEBQcGAwEC/8QAMhEAAgEDAgQEBAUFAQAAAAAAAAECAwQRBSESMUFhBhNRgSIycaEVUrHB0RQkQmKR8P/aAAwDAQACEQMRAD8A9U0REAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBfiaaKnifPPI2OONpe973ANa0dyST2AA7r9qfOuLPKnDdDqq2W+d0VXlNZFZw5p9oQOa6Sf8AqMcbmH+cUqxtJX1zC2hzk0vp39uZEv7yNha1LqfKKb+vb35HFrOvfQSlrJqWKXIKtsUjmNmgtwMcoB25t3eDxPiNwOx8F/H7v3Qj+T5R/wCNb+cXnPsD4hZ7oRplHq7qtY8GqaiSnoat8k1dLEQJG08TC94aT4OdxDAdjsXg+S06v4O0i2oyrVXPEU29109jK6HjXWbqtGhSjDik0ls+vueguA9VWF6oVr6HAsLzW8OhIE0sVsjZDCT4CSV8rY2HbuAXbkeAK3NDI6WJkj4XxOc0ExvILmn3HiSN/oJC67GsZx/DrJS45i9oprZbKJno4KanZxYwe/3kk9yTuSSSSSu0WYXU7edR/wBNBxj3eX78karaQuIU1/VTUpdcLC9t2/uERFGJQREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBSD8I1DM7DcMqAD6Fl3njd7uboCW/wDpr1Xy1P1PaUT6waRXTHLZG193onsudrDvOpiB9j6XsdJGD5F4PkrbQrqFnqVGtUeIp79s7Z9slPr9rUvdMrUKSzJrbvjfHvjB5WLOdENSX6Sap2HO3QST0tDM6KuiZ8aSllaY5dh5uaHcwPNzQFhD45IpHRSxvjkjcWPY9pa5rgdiCD3BB7EL8rcq9GFzSlRqLMZJp/RmC0K1S1qxrU3iUWmvqj2ftF2tt+tdJerNXQ1lDXwsqKaoheHMlieAWuaR4gggrmLzv6Qup52mVwh04zqtP2J18x9UqpD+5c73eZ8oHOJLvJjjy7AuXocx7ZGh7HBzXDcEeBCw7WdIraNcujU3i94v1X8rqv2wb1oms0datlWp7SW0l6P+PR/vk6jKMxxPCLabxmGR22zUXLgJ66pZC1zvJrS4jk75h3WD/dQdPvys4/8AWP1KUOqZlDlfV7YcVz66y0uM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", iA, tA];

            function pA() {
                return (0, W.jsx)("div", {
                    className: aA,
                    children: (0, W.jsx)("div", {
                        className: sA,
                        children: (0, W.jsx)("div", {
                            className: "".concat(cA, " ").concat(mA),
                            children: (0, W.jsxs)("div", {
                                className: "".concat(rA, " ").concat(nA),
                                children: [oA.map(((A, e) => (0, W.jsx)(s.P.div, {
                                    className: lA,
                                    whileHover: {
                                        scale: 1.05,
                                        filter: "brightness(1.5)"
                                    },
                                    children: (0, W.jsx)("img", {
                                        src: A,
                                        alt: "Image ".concat(e + 1),
                                        className: dA
                                    })
                                }, "original-".concat(e)))), oA.map(((A, e) => (0, W.jsx)(s.P.div, {
                                    className: lA,
                                    whileHover: {
                                        scale: 1.05,
                                        filter: "brightness(1.5)"
                                    },
                                    children: (0, W.jsx)("img", {
                                        src: A,
                                        alt: "Image ".concat(e + 1),
                                        className: dA
                                    })
                                }, "clone-".concat(e))))]
                            })
                        })
                    })
                })
            }
            const IA = i.p + "static/media/frame.5120bddbc46eb1f1566324d64596ae51.svg";
            const uA = i.p + "static/media/rectangle.6da6308e34866cfa1f65653e39f92326.svg";
            var EA = i(1045),
                hA = i(53183),
                gA = i(32115);
            i(92342);
            const RA = i.p + "static/media/speaker1.5cadb27238dc77edc86f.png",
                vA = i.p + "static/media/speaker2.4ff352c7acb7d33ff9f6.png",
                fA = i.p + "static/media/speaker3.d041ecf878f7a6b63913.png",
                xA = i.p + "static/media/speaker4.704ff37007a1ffae5446.png",
                SA = i.p + "static/media/speaker5.9743d6403fdf0d17c41d.png",
                bA = i.p + "static/media/speaker6.3e21fb0a0cdb8c5a8d44.png",
                jA = i.p + "static/media/speaker7.b66c643b44cf4dea0dd8.png";
            var NA = i(1529);
            const BA = i.p + "static/media/MMC.5a5655bb2acb059d7c5d3e0f78b6b656.svg";
            var CA;
            const wA = [{
                    id: 1,
                    image: RA,
                    name: "Tyaga Iyer",
                    description: "IDFC First Bank CTO"
                }, {
                    id: 2,
                    image: vA,
                    name: "Pushparanjan Malajure",
                    description: "Marsh Mclennan Operations GCC Leader"
                }, {
                    id: 3,
                    image: fA,
                    name: "Ambarish Kenghe",
                    description: "Angel One Group CEO"
                }, {
                    id: 4,
                    image: xA,
                    name: "Pankaj Gupta",
                    description: "Godrej Finance MD & CEO"
                }, {
                    id: 5,
                    image: SA,
                    name: "Suresh Mansharamani",
                    description: "Founder of Tajurba"
                }, {
                    id: 6,
                    image: bA,
                    name: "Naveen Tewari",
                    description: "InMobi CEO"
                }, {
                    id: 7,
                    image: jA,
                    name: "Ganesh AR",
                    description: "CTO, Jio Financial Services"
                }],
                QA = NA.Ay.img(CA || (CA = (0, t.A)(["\n  position: fixed;\n  z-index: 1;\n  width: 350px;\n  top: 160px;\n  left: 150px;\n\n  @media (max-width: 1024px) {\n    width: 200px;\n    left: 120px;\n  }\n\n  @media (max-width: 480px) {\n    width: 200px;\n    left: 20px;\n  }\n"]))),
                yA = () => {
                    const {
                        user: A,
                        googleSignIn: e
                    } = (0, hA.o)(), i = (0, EA.Zp)(), [t, T] = (0, a.useState)(0), [O, k] = (0, a.useState)(!1), [J, _] = (0, a.useState)(window.innerWidth < 700);
                    (0, a.useEffect)((() => {
                        (async () => {
                            if (null !== A && void 0 !== A && A.email) try {
                                const e = await fetch("https://techfest.org/api/checkSummitRegistration/?email=".concat(A.email)),
                                    i = await e.json();
                                k(i.registered)
                            } catch (e) {
                                console.error(e)
                            }
                        })()
                    }), [A]);
                    const q = async () => {
                        if (!A) try {
                            await e()
                        } catch (t) {
                            return void gA.oR.error("Login failed. Please try again.")
                        }
                        O ? window.open("https://konfhub.com/summit25", "_blank") : i("/summit/register")
                    };
                    (0, a.useEffect)((() => {
                        const A = () => {
                            const A = window.scrollY;
                            T(Math.min(A / 80, 9))
                        };
                        return window.addEventListener("scroll", A), () => window.removeEventListener("scroll", A)
                    }), []);
                    const U = A => {
                        let {
                            images: e
                        } = A;
                        const i = ["AI Summit", "Industry 4.0", "Fintech Summit"];
                        return (0, W.jsx)("div", {
                            className: S,
                            children: e.map(((A, e) => (0, W.jsxs)("div", {
                                className: b,
                                children: [(0, W.jsx)("h3", {
                                    className: y,
                                    children: i[e]
                                }), (0, W.jsx)("img", {
                                    src: A,
                                    alt: i[e],
                                    className: j
                                })]
                            }, e)))
                        })
                    };
                    return (0, a.useEffect)((() => {
                        const A = () => _(window.innerWidth < 700);
                        return window.addEventListener("resize", A), () => window.removeEventListener("resize", A)
                    }), []), (0, W.jsxs)(W.Fragment, {
                        children: [(0, W.jsxs)("section", {
                            className: n,
                            children: [(0, W.jsx)("div", {
                                className: c,
                                style: {
                                    backgroundImage: "url(".concat(V, ")"),
                                    filter: "blur(".concat(t + 2, "px)")
                                }
                            }), (0, W.jsx)("div", {
                                className: l,
                                children: (0, W.jsx)("h1", {
                                    onClick: q,
                                    style: {
                                        cursor: "pointer"
                                    },
                                    children: O ? "PAY NOW" : "REGISTER NOW"
                                })
                            }), (0, W.jsx)("div", {
                                className: r,
                                children: (0, W.jsxs)("h1", {
                                    children: ["INTERNATIONAL ", (0, W.jsx)("br", {}), " SUMMIT"]
                                })
                            }), (0, W.jsx)(QA, {
                                src: BA,
                                alt: "mmc"
                            }), (0, W.jsx)("div", {
                                className: m,
                                children: (0, W.jsx)(pA, {})
                            })]
                        }), (0, W.jsxs)("div", {
                            className: f,
                            children: [(0, W.jsx)(L.A, {
                                text: "Genres"
                            }), (0, W.jsxs)("div", {
                                className: N,
                                children: [!J && (0, W.jsx)("div", {
                                    className: x,
                                    children: [{
                                        img: H,
                                        title: "AI Summit"
                                    }, {
                                        img: P,
                                        title: "Industry 4.0"
                                    }, {
                                        img: D,
                                        title: "Fintech Summit"
                                    }].map(((A, e) => (0, W.jsxs)("div", {
                                        className: B,
                                        children: [(0, W.jsx)(s.P.h3, {
                                            initial: {
                                                opacity: 0,
                                                y: 50,
                                                scale: .9
                                            },
                                            whileInView: {
                                                opacity: 1,
                                                y: 0,
                                                scale: 1
                                            },
                                            viewport: {
                                                once: !0,
                                                amount: .3
                                            },
                                            transition: {
                                                duration: .6,
                                                delay: .2 * e,
                                                ease: "easeOut"
                                            },
                                            className: w,
                                            children: A.title
                                        }), (0, W.jsx)(s.P.img, {
                                            src: A.img,
                                            alt: A.title,
                                            initial: {
                                                opacity: 0,
                                                y: 50,
                                                scale: .9
                                            },
                                            whileInView: {
                                                opacity: 1,
                                                y: 0,
                                                scale: 1
                                            },
                                            viewport: {
                                                once: !0,
                                                amount: .3
                                            },
                                            transition: {
                                                duration: .6,
                                                delay: .2 * e,
                                                ease: "easeOut"
                                            },
                                            className: C
                                        })]
                                    }, e)))
                                }), J && (0, W.jsx)(U, {
                                    images: [H, P, D]
                                })]
                            }), (0, W.jsx)(L.A, {
                                text: "Perks & Benefits"
                            }), (0, W.jsx)(M, {}), (0, W.jsx)("div", {
                                className: d,
                                children: (0, W.jsx)("h1", {
                                    onClick: q,
                                    style: {
                                        cursor: "pointer"
                                    },
                                    children: O ? "PAY NOW" : "REGISTER NOW"
                                })
                            }), (0, W.jsx)(L.A, {
                                text: "Speakers"
                            }), (0, W.jsx)("div", {
                                className: o,
                                children: wA.map((A => (0, W.jsxs)("div", {
                                    className: p,
                                    children: [(0, W.jsx)("img", {
                                        src: IA,
                                        className: I,
                                        alt: "frame"
                                    }), (0, W.jsx)("div", {
                                        className: u,
                                        children: (0, W.jsx)("img", {
                                            src: A.image,
                                            className: E,
                                            alt: A.name
                                        })
                                    }), (0, W.jsxs)("div", {
                                        className: h,
                                        children: [(0, W.jsx)("img", {
                                            src: uA,
                                            className: g,
                                            alt: "rect"
                                        }), (0, W.jsx)("span", {
                                            className: R,
                                            children: A.name
                                        })]
                                    }), (0, W.jsx)("div", {
                                        className: v,
                                        children: A.description
                                    })]
                                }, A.id)))
                            }), (0, W.jsxs)("div", {
                                className: Q,
                                children: [(0, W.jsxs)("span", {
                                    children: ["Vassu Sharma", (0, W.jsx)("br", {}), (0, W.jsx)("a", {
                                        href: "tel:+918306628479",
                                        children: "+91 8306628479"
                                    }), "vassu@techfest.org"]
                                }), (0, W.jsxs)("span", {
                                    children: ["Devam Jasani", (0, W.jsx)("br", {}), (0, W.jsx)("a", {
                                        href: "tel:+918469218000",
                                        children: "+91 8469218000"
                                    }), "devam@techfest.org"]
                                })]
                            })]
                        })]
                    })
                }
        }
    }
]);
//# sourceMappingURL=453.660583e8.chunk.js.map