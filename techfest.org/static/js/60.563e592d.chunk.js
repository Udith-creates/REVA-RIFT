"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
    [60], {
        17141: (t, n, e) => {
            e.r(n), e.d(n, {
                default: () => tn
            });
            var a = e(57528),
                i = e(65043),
                s = e(1529),
                r = e(75030);
            const o = "Robowars_cont__KVHTG",
                A = "Robowars_wrapper__qwFTx",
                c = "Robowars_rightPanel__zIte7",
                d = "Robowars_customBoxWrapper__D6FH7",
                l = "Robowars_leftShutter__F1X5u",
                p = "Robowars_rightShutter__cwiSu",
                x = "Robowars_customBox__jaza+",
                h = "Robowars_content__EHf3o",
                m = "Robowars_contactsContainer__W+Oy3",
                f = "Robowars_contact__1hepA",
                g = "Robowars_partners__m0K-s",
                b = "Robowars_partnerItem__ExUwH",
                v = "Robowars_partnerimg__CmGfs",
                u = "Robowars_deadlineText__zjY7-";
            const w = e.p + "static/media/leftShutter.3c7005804e2b3fbdfc903d608bbcb170.svg";
            const j = e.p + "static/media/rightShutter.97be51ed329541c3cbd9c0b656bf0ee5.svg";
            var y = e(79722),
                P = e(1045),
                R = e(53183);
            const X = {
                cardsContainer: "Cards_cardsContainer__NWFqK",
                card: "Cards_card__iYedQ",
                compiCard: "Cards_compiCard__1lFVD",
                chotuLeft: "Cards_chotuLeft__x9AL6",
                chotuRight: "Cards_chotuRight__jxuzR",
                cardInfo: "Cards_cardInfo__jVFK8",
                name: "Cards_name__dFXLr",
                image: "Cards_image__agPRi",
                explore: "Cards_explore__JiN9P",
                btn: "Cards_btn__8fEXj",
                registered: "Cards_registered__5NuYo",
                closed: "Cards_closed__f4yri",
                oiii: "Cards_oiii__k8dYM",
                prize: "Cards_prize__ta7ao",
                actions: "Cards_actions__20rZp"
            };
            const z = e.p + "static/media/roboCard.52343bd84364cbb2f63d6b1897b736cb.svg";
            var C = e(70579);
            const N = () => {
                const [t, n] = (0, i.useState)([]), [e, a] = (0, i.useState)(null), {
                    googleSignIn: s,
                    user: r
                } = (0, R.o)(), o = (0, P.Zp)(), A = null === r || void 0 === r ? void 0 : r.email;
                (0, i.useEffect)((() => {
                    (async () => {
                        try {
                            const t = (await y.A.get("https://techfest.org/api/robowars/", {
                                headers: {
                                    "X-Email": A || ""
                                }
                            })).data.sort(((t, n) => t.robowar_id - n.robowar_id));
                            n(t)
                        } catch (t) {
                            console.error("Error fetching Robowars data:", t)
                        }
                    })()
                }), [A]), (0, i.useEffect)((() => {
                    r && e && (o("".concat(e, "/register")), a(null))
                }), [r, e, o]);
                return (0, C.jsxs)("div", {
                    className: X.Technorion,
                    children: [(0, C.jsx)("div", {
                        className: "blackGradient-to-bottom"
                    }), (0, C.jsx)("div", {
                        className: "technorion_cards",
                        children: (0, C.jsx)("div", {
                            className: "container",
                            style: {
                                maxWidth: "100%"
                            },
                            children: (0, C.jsx)("div", {
                                className: X.cardsContainer,
                                children: t.map((t => (0, C.jsxs)("div", {
                                    className: X.card,
                                    children: [(0, C.jsx)("img", {
                                        src: z,
                                        alt: "",
                                        className: X.compiCard
                                    }), (0, C.jsx)("img", {
                                        src: "data:image/png;base64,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",
                                        alt: "",
                                        className: X.chotuLeft
                                    }), (0, C.jsx)("img", {
                                        src: "data:image/png;base64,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",
                                        alt: "",
                                        className: X.chotuRight
                                    }), (0, C.jsxs)("div", {
                                        className: X.cardInfo,
                                        children: [(0, C.jsx)("p", {
                                            className: X.name,
                                            children: t.category
                                        }), (0, C.jsx)("img", {
                                            src: "https://techfest.org".concat(t.img),
                                            alt: "",
                                            className: X.image
                                        })]
                                    }), (0, C.jsxs)("div", {
                                        className: X.actions,
                                        children: [null === r ? (0, C.jsx)("div", {
                                            className: X.btn,
                                            children: (0, C.jsx)("button", {
                                                onClick: () => (async t => {
                                                    try {
                                                        a(t), await s()
                                                    } catch (n) {
                                                        console.log(n)
                                                    }
                                                })(t.category),
                                                className: X.btn,
                                                children: "Register"
                                            })
                                        }) : t.is_registered ? (0, C.jsx)("div", {
                                            className: X.registered,
                                            children: "Registered"
                                        }) : t.closed ? (0, C.jsx)("div", {
                                            className: X.closed,
                                            children: "Closed"
                                        }) : (0, C.jsx)("div", {
                                            className: X.btn,
                                            children: (0, C.jsx)(P.N_, {
                                                to: "".concat(t.category, "/register"),
                                                children: "Register"
                                            })
                                        }), (0, C.jsx)("div", {
                                            className: X.explore,
                                            children: t.statement && (0, C.jsx)("a", {
                                                className: X.psExplore,
                                                href: "https://techfest.org".concat(t.statement),
                                                target: "_blank",
                                                rel: "noreferrer",
                                                children: "Explore"
                                            })
                                        })]
                                    })]
                                }, t.robowar_id)))
                            })
                        })
                    })]
                })
            };
            var Q = e(85921),
                T = e(35843),
                O = e(15751);
            const E = e.p + "static/media/leftReach.46cd3b3bdd8313a93631b7b16474b397.svg";
            const I = e.p + "static/media/rightReach.432911bfee6c1d6d8b5150142e024c6d.svg",
                H = "OurReach_ourReach__PiMeX",
                K = "OurReach_reachCard__ih6Bd",
                W = "OurReach_reachImg__2MVNH",
                B = "OurReach_center__mTsJR",
                Z = "OurReach_leftMove__x+fR0",
                q = "OurReach_rightMove__Sm2bZ",
                D = "OurReach_reachText__AIqHm",
                S = "OurReach_textVisible__5fvIn",
                k = [{
                    title: "PRIZE MONEY",
                    count: 10,
                    suffix: "L+"
                }, {
                    title: "INTERNATIONAL COUNTRIES",
                    count: 25,
                    suffix: "+"
                }, {
                    title: "AUDIENCE",
                    count: 7,
                    suffix: "K+"
                }],
                V = () => {
                    const [t, n] = (0, T.Wx)({
                        triggerOnce: !0,
                        threshold: .3
                    });
                    return (0, C.jsx)("div", {
                        ref: t,
                        className: H,
                        children: k.map(((t, e) => (0, C.jsxs)("div", {
                            className: K,
                            children: [(0, C.jsx)("img", {
                                src: E,
                                alt: "left",
                                className: "".concat(W, " ").concat(n ? Z : B)
                            }), (0, C.jsxs)("div", {
                                className: "".concat(D, " ").concat(n ? S : ""),
                                children: [t.title, (0, C.jsx)("br", {}), n && (0, C.jsx)(O.Ay, {
                                    end: t.count,
                                    duration: 2,
                                    separator: ",",
                                    suffix: t.suffix
                                })]
                            }), (0, C.jsx)("img", {
                                src: I,
                                alt: "right",
                                className: "".concat(W, " ").concat(n ? q : B)
                            })]
                        }, e)))
                    })
                };
            const L = e.p + "static/media/bottomRightCorner.9fcb67a8fa283376e25da89569bb3874.svg";
            const M = e.p + "static/media/topLeftCorner.083e3b594667aee56e0d3acd5723f61c.svg";
            var Y, F, U, G, _;
            const J = "polygon(300px 0%, calc(100% - 0px) 0%, 100% 0px, 100% calc(100% - 15px), calc(100% - 200px) 100%, 00px 100%, 0% calc(100% - 0px), 0% 15px)",
                $ = "polygon(300px 0%, calc(100% - 0px) 0%, 100% 0px, 100% calc(100% - 15px), calc(100% - 200px) 100%, 00px 100%, 0% calc(100% - 0px), 0% 15px)",
                tt = 1.7,
                nt = [0, .29, .43, .68, 1],
                et = {
                    hidden: {
                        opacity: 0,
                        scaleX: 0,
                        y: 50,
                        clipPath: J
                    },
                    visible: {
                        opacity: [0, 1, 1, 1, 1],
                        scaleX: [0, 0, .1, .1, 1],
                        clipPath: [J, J, J, J, "polygon(17.5px 0%, calc(100% - 15px) 0%, 100% 15px, 100% calc(100% - 15px), calc(100% - 15px) 100%, 15px 100%, 0% calc(100% - 15px), 0% 17.5px)"],
                        y: [50, 0, 0, 0, 0],
                        transition: {
                            duration: tt,
                            times: nt,
                            ease: "easeInOut"
                        }
                    }
                },
                at = {
                    hidden: {
                        opacity: 0,
                        scaleX: 0,
                        y: 50,
                        clipPath: $
                    },
                    visible: {
                        opacity: [0, 1, 1, 1, 1],
                        scaleX: [0, 0, .1, .1, 1],
                        clipPath: [$, $, $, $, "polygon(10px 0%, calc(100% - 10px) 0%, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0% calc(100% - 10px), 0% 10px)"],
                        y: [50, 0, 0, 0, 0],
                        transition: {
                            duration: tt,
                            times: nt,
                            ease: "easeInOut"
                        }
                    }
                },
                it = {
                    hidden: {
                        opacity: 0
                    },
                    visible: {
                        opacity: [0, 0, 0, 0, 1],
                        transition: {
                            duration: tt,
                            times: nt,
                            ease: "easeIn"
                        }
                    }
                },
                st = {
                    hidden: {
                        opacity: 0,
                        left: "50%",
                        y: 50
                    },
                    visible: {
                        opacity: [0, 1, 1, 1, 1],
                        left: ["50%", "50%", "45%", "45%", "0%"],
                        y: [50, 0, 0, 0, 0],
                        transition: {
                            duration: tt,
                            times: nt,
                            ease: "easeInOut"
                        }
                    }
                },
                rt = {
                    hidden: {
                        opacity: 0,
                        right: "50%",
                        y: 50
                    },
                    visible: {
                        opacity: [0, 1, 1, 1, 1],
                        right: ["50%", "50%", "45%", "45%", "0%"],
                        y: [50, 0, 0, 0, 0],
                        transition: {
                            duration: tt,
                            times: nt,
                            ease: "easeInOut"
                        }
                    }
                },
                ot = t => {
                    let {
                        text: n,
                        onClick: e
                    } = t;
                    const [a, s] = (0, i.useState)(window.innerWidth <= 480);
                    return (0, i.useEffect)((() => {
                        const t = () => {
                            s(window.innerWidth <= 480)
                        };
                        return window.addEventListener("resize", t), () => window.removeEventListener("resize", t)
                    }), []), (0, C.jsx)(C.Fragment, {
                        children: a ? (0, C.jsxs)(At, {
                            initial: "hidden",
                            whileInView: "visible",
                            viewport: {
                                once: !0,
                                margin: "0px 0px -100px 0px"
                            },
                            onClick: e,
                            children: [(0, C.jsx)(lt, {
                                variants: at
                            }), (0, C.jsx)(ct, {
                                src: M,
                                variants: st
                            }), (0, C.jsx)(dt, {
                                src: L,
                                variants: rt
                            }), (0, C.jsx)(pt, {
                                variants: it,
                                children: n
                            })]
                        }) : (0, C.jsxs)(At, {
                            initial: "hidden",
                            whileInView: "visible",
                            viewport: {
                                once: !0,
                                margin: "0px 0px -100px 0px"
                            },
                            onClick: e,
                            children: [(0, C.jsx)(lt, {
                                variants: et
                            }), (0, C.jsx)(ct, {
                                src: M,
                                variants: st
                            }), (0, C.jsx)(dt, {
                                src: L,
                                variants: rt
                            }), (0, C.jsx)(pt, {
                                variants: it,
                                children: n
                            })]
                        })
                    })
                },
                At = (0, s.Ay)(r.P.button)(Y || (Y = (0, a.A)(["\n  transform-origin: center;\n  position: absolute;\n  bottom: 0;\n\n  display: flex;\n  justify-content: center;\n  align-items: center;\n\n  z-index: 30;\n\n  padding: 0px 45px;\n  background-color: #09090901;\n  // backdrop-filter: blur(2px);\n  // filter: drop-shadow(0px 4px 20px #1F26871a);\n  // box-shadow: inset 0 0 16px 0 #ffffff26;\n\n  border: none;\n  cursor: pointer;\n  outline: none;\n  // clip-path: polygon(17.5px 0%, calc(100% - 15px) 0%, 100% 15px, 100% calc(100% - 15px), calc(100% - 15px) 100%, 15px 100%, 0% calc(100% - 15px), 0% 16.5px);\n\n  &:hover {\n\n  }\n\n  @media (max-width: 480px) {\n    padding: 0px 40px;\n    // clip-path: polygon(17.5px 0%, calc(100% - 15px) 0%, 100% 15px, 100% calc(100% - 15px), calc(100% - 15px) 100%, 15px 100%, 0% calc(100% - 15px), 0% 16.5px);\n    width: 50%;\n    height: auto;\n  }\n"]))),
                ct = (0, s.Ay)(r.P.img)(F || (F = (0, a.A)(["\n  position: absolute;\n  top: 0;\n  left: 0;\n  filter: drop-shadow(0px 0px 4px #fff);\n  translate: -4px -4px;\n\n  @media (max-width: 480px) {\n    width: 11%;\n    translate: -1.5px -1.5px;\n  }\n\n\n  // &::before {\n  //   content: '';\n  //   position: absolute;\n  //   top: 0;\n  //   left: 0;\n  //   width: 25px;\n  //   height: 45px;\n  //   border-top: 3px solid white;\n  //   border-left: 3px solid white;\n  //   background: linear-gradient(135deg, transparent 0%, transparent 10%, white 10%, white 20%, transparent 20%, transparent 100%);\n  // }\n"]))),
                dt = (0, s.Ay)(r.P.img)(U || (U = (0, a.A)(["\n  position: absolute;\n  bottom: 0;\n  right: 0;\n  filter: drop-shadow(0px 0px 4px #fff);\n  translate: 4px 4px;\n\n  @media (max-width: 480px) {\n    width: 11%;\n    translate: 1.5px 1.5px;\n  }\n\n\n  // &::after {\n  //   content: '';\n  //   position: absolute;\n  //   bottom: 0;\n  //   right: 0;\n  //   width: 25px;\n  //   height: 45px;\n  //   border-bottom: 3px solid white;\n  //   border-right: 3px solid white;\n  //   background: linear-gradient(135deg, transparent 0%, transparent 80%, white 80%, white 90%, transparent 90%, transparent 100%);\n  // }\n"]))),
                lt = (0, s.Ay)(r.P.div)(G || (G = (0, a.A)(["\n  position: absolute;\n  width: 100%;\n  height: 100%;\n\n  // background-color: #0091FF14;\n  // backdrop-filter: blur(2px);\n  // filter: drop-shadow(0px 4px 20px #1F26871a);\n  background-color: #ff3b3b14;      /* translucent red instead of blue */\n  filter: drop-shadow(0px 4px 20px #6c00001a); /* soft red glow */\n  box-shadow: inset 0 0 16px 0 #ff808026;      /* inner red tint */\n  // box-shadow: inset 0 0 16px 0 #ffffff26;\n  z-index: -1;\n  // clip-path: polygon(17.5px 0%, calc(100% - 15px) 0%, 100% 15px, 100% calc(100% - 15px), calc(100% - 15px) 100%, 15px 100%, 0% calc(100% - 15px), 0% 17.5px);\n"]))),
                pt = (0, s.Ay)(r.P.h1)(_ || (_ = (0, a.A)(["\n  position: relative;\n  font-size: 40px;\n  font-weight: 700;\n  color: #fff;\n  pointer-events: none;\n\n  @media (max-width: 768px) {\n    font-size: 24px;\n  }\n\n  @media (max-width: 480px) {\n    font-size: 10px;\n  }\n"])));
            var xt = e(19927);
            const ht = e.p + "static/media/LeftBot.a2a67832715422a45865.png",
                mt = e.p + "static/media/RightBot.e8943cf0aafa10398476.png",
                ft = e.p + "static/media/BotCrash.bc6eaad91f486e0089a4.png",
                gt = e.p + "static/media/gradBgImg.edbc75a9b098ff159c3e.png",
                bt = e.p + "static/media/TitleText.6042380cfee97b4872f9.png",
                vt = e.p + "static/media/LeftBotMobile.f51c8d4a27031a00e2d7.png",
                ut = e.p + "static/media/RightBotMobile.2b0f05b9e8e5806625a7.png",
                wt = e.p + "static/media/topFlame.109cd42c902ef1187dfa.png";
            var jt, yt, Pt, Rt, Xt, zt, Ct;
            const Nt = {
                    hidden: {
                        opacity: 0,
                        scale: 8,
                        filter: "blur(10px)"
                    },
                    visible: {
                        opacity: 1,
                        scale: 1,
                        filter: "blur(0px)",
                        transition: {
                            duration: .5,
                            ease: "easeIn"
                        }
                    }
                },
                Qt = {
                    initial: {
                        x: 0,
                        rotate: 0,
                        opacity: 0
                    },
                    shake: {
                        opacity: 1,
                        x: [0, -20, 20, -15, 15, -10, 10, -5, 5, 0],
                        rotate: [0, -6, 6, -4, 4, -2, 2, 0],
                        transition: {
                            opacity: {
                                duration: 0
                            },
                            duration: .7,
                            ease: "easeInOut"
                        }
                    }
                },
                Tt = {
                    initial: {
                        x: 0,
                        rotate: 0,
                        opacity: 0
                    },
                    shake: {
                        opacity: 1,
                        x: [0, -10, 10, -5, 5, -3, 3, -2, 2, 0],
                        rotate: [0, -3, 3, -2, 2, -1, 1, 0],
                        transition: {
                            opacity: {
                                duration: 0
                            },
                            duration: .7,
                            ease: "easeInOut"
                        }
                    }
                },
                Ot = (0, s.Ay)(r.P.div)(jt || (jt = (0, a.A)(["\n  min-height: 100vh;\n  position: relative;\n  width: auto;\n  height: auto;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  background-color: #f0f0f0;\n"]))),
                Et = (0, s.Ay)(r.P.img)(yt || (yt = (0, a.A)(["\n  translate: 0 4rem;\n  position: absolute;\n  z-index: 40;\n  width: 55vw;\n\n  @media (max-width: 1024px) {\n    width: 70vw;\n    translate: 0 0rem;\n  }\n\n  @media (max-width: 768px) {\n    width: 70vw;\n    translate: 0 1rem;\n  }\n\n  @media (max-width: 480px) {\n    width: 60vw;\n    translate: 0 2rem;\n  }\n"]))),
                It = s.Ay.div(Pt || (Pt = (0, a.A)(["\n  position: absolute;\n  width: 100vw;\n  height: 100vh;\n\n  @media (max-width: 1024px) {\n    width: 70vw;\n  }\n\n  @media (max-width: 768px) {\n    width: 70vw;\n  }\n\n  @media (max-width: 480px) {\n    width: 50vw;\n  }\n"]))),
                Ht = (0, s.Ay)(r.P.img)(Rt || (Rt = (0, a.A)(["\n  position: absolute;\n  top: -12%;\n  \n  height: 130%;\n\n  @media (max-width: 1024px) {\n    top: 15%;\n    height: 75%;\n  }\n\n  @media (max-width: 768px) {\n    top: 20%;\n    height: 70%;\n  }\n\n  @media (max-width: 480px) {\n    top: 32%;\n    left: -75%;\n    height: 39%;\n  }\n"]))),
                Kt = (0, s.Ay)(r.P.img)(Xt || (Xt = (0, a.A)(["\n  position: absolute;\n  object-cover: fit;\n  \n  height: 123%;\n  z-index: 10;\n\n  @media (max-width: 1024px) {\n    width: 740px;\n    height: auto;\n  }\n\n  @media (max-width: 768px) {\n    width: 690px;\n    height: auto;\n  }\n\n  @media (max-width: 480px) {\n    width: 400px;\n    height: auto;\n  }\n"]))),
                Wt = (0, s.Ay)(r.P.img)(zt || (zt = (0, a.A)(["\n  object-fit: cover;\n  position: absolute;\n  z-index: 20;\n  width: 100vw;\n\n  @media (max-width: 768px) {\n    width: 100vw;\n  }\n\n  @media (max-width: 480px) {\n    width: 430px;\n    height: auto;\n  }\n"]))),
                Bt = s.Ay.img(Ct || (Ct = (0, a.A)(["\n  object-fit: cover;\n  position: absolute;\n  z-index: 21;\n  width: 100vw;\n  top: 0;\n\n  @media (max-width: 1024px) {\n    top: 20vh;\n  }\n\n  @media (max-width: 768px) {\n    top: 25vh;\n  }\n\n  @media (max-width: 480px) {\n    top: 35vh;\n  }\n"]))),
                Zt = () => {
                    const [t, n] = (0, i.useState)(!0), e = (0, xt.E)(), a = (0, xt.E)(), s = (0, xt.E)(), r = (0, xt.E)(), o = (0, xt.E)(), A = (0, xt.E)(), c = (0, xt.E)(), [d, l] = (0, i.useState)(window.innerWidth <= 480);
                    return (0, i.useEffect)((() => {
                        const t = () => {
                            l(window.innerWidth <= 480)
                        };
                        return window.addEventListener("resize", t), () => window.removeEventListener("resize", t)
                    }), []), (0, i.useEffect)((() => {
                        (async () => {
                            await Promise.all([d ? (e.start({
                                x: "-10%",
                                transition: {
                                    delay: .1,
                                    duration: .5,
                                    ease: "easeIn"
                                }
                            }), a.start({
                                x: "10%",
                                transition: {
                                    delay: .1,
                                    duration: .5,
                                    ease: "easeIn"
                                }
                            })) : (e.start({
                                x: "0",
                                transition: {
                                    delay: .3,
                                    duration: .5,
                                    ease: "easeIn"
                                }
                            }), a.start({
                                x: "0",
                                transition: {
                                    delay: .3,
                                    duration: .5,
                                    ease: "easeIn"
                                }
                            }))]), e.start({
                                opacity: 0,
                                transition: {
                                    duration: .1
                                }
                            }), a.start({
                                opacity: 0,
                                transition: {
                                    duration: .1
                                }
                            }), s.start({
                                opacity: 1,
                                scale: 1.1,
                                transition: {
                                    duration: .1
                                }
                            }), o.start({
                                x: [0, -10, 10, -10, 10, -5, 5, 0],
                                y: [0, 5, -5, 5, -5, 2, -2, 0],
                                transition: {
                                    duration: .5,
                                    ease: "easeInOut"
                                }
                            }), await new Promise((t => setTimeout(t, 600))), await r.start({
                                opacity: 1,
                                clipPath: "circle(150% at 50% 50%)",
                                transition: {
                                    duration: 2,
                                    ease: "easeOut"
                                }
                            }), await A.start("visible"), c.start("shake")
                        })()
                    }), [e, a, s, r, o]), (0, C.jsx)(C.Fragment, {
                        children: d ? (0, C.jsxs)(Ot, {
                            animate: o,
                            children: [(0, C.jsx)(Et, {
                                src: bt,
                                alt: "International Robowars",
                                initial: "hidden",
                                animate: A,
                                variants: Nt
                            }), t && (0, C.jsxs)(C.Fragment, {
                                children: [(0, C.jsxs)(It, {
                                    children: [(0, C.jsx)(Ht, {
                                        src: vt,
                                        alt: "Left Bot",
                                        initial: {
                                            x: "-100vw"
                                        },
                                        animate: e
                                    }), (0, C.jsx)(Ht, {
                                        src: ut,
                                        alt: "Right Bot",
                                        initial: {
                                            x: "100vw"
                                        },
                                        animate: a
                                    })]
                                }), (0, C.jsx)(Kt, {
                                    src: ft,
                                    alt: "Bot Crash",
                                    initial: {
                                        opacity: 0,
                                        scale: .5
                                    },
                                    animate: s
                                })]
                            }), (0, C.jsx)(Wt, {
                                src: gt,
                                initial: {
                                    opacity: 0,
                                    clipPath: "circle(0% at 50% 50%)"
                                },
                                animate: r
                            }), (0, C.jsx)(Wt, {
                                src: gt,
                                initial: "initial",
                                variants: Tt,
                                animate: c
                            }), (0, C.jsx)(Bt, {
                                src: wt
                            })]
                        }) : (0, C.jsxs)(Ot, {
                            animate: o,
                            children: [(0, C.jsx)(Et, {
                                src: bt,
                                alt: "International Robowars",
                                initial: "hidden",
                                animate: A,
                                variants: Nt
                            }), t && (0, C.jsxs)(C.Fragment, {
                                children: [(0, C.jsx)(Ht, {
                                    src: ht,
                                    alt: "Left Bot",
                                    initial: {
                                        x: "-70vw"
                                    },
                                    animate: e
                                }), (0, C.jsx)(Ht, {
                                    src: mt,
                                    alt: "Right Bot",
                                    initial: {
                                        x: "70vw"
                                    },
                                    animate: a
                                }), (0, C.jsx)(Kt, {
                                    src: ft,
                                    alt: "Bot Crash",
                                    initial: {
                                        opacity: 0,
                                        scale: .5
                                    },
                                    animate: s
                                })]
                            }), (0, C.jsx)(Wt, {
                                src: gt,
                                initial: {
                                    opacity: 0,
                                    clipPath: "circle(0% at 50% 50%)"
                                },
                                animate: r
                            }), (0, C.jsx)(Bt, {
                                src: wt
                            }), (0, C.jsx)(Wt, {
                                src: gt,
                                initial: "initial",
                                variants: Qt,
                                animate: c
                            })]
                        })
                    })
                },
                qt = e.p + "static/media/botleague.2452d2e1b14d46a525e4.png",
                Dt = e.p + "static/media/techolympics.da9eec34cc3c902a59ee.png",
                St = e.p + "static/media/flame.2bed37542f56aebf7498.mp4";
            var kt, Vt, Lt, Mt, Yt, Ft, Ut, Gt, _t, Jt;
            const $t = {
                    hidden: {
                        opacity: 0,
                        y: 200
                    },
                    visible: {
                        opacity: 1,
                        y: 0,
                        transition: {
                            duration: .7,
                            ease: "easeInOut"
                        }
                    }
                },
                tn = () => {
                    const t = (0, i.useRef)(null);
                    return (0, C.jsx)(C.Fragment, {
                        children: (0, C.jsxs)(nn, {
                            children: [(0, C.jsxs)(en, {
                                children: [(0, C.jsx)(Zt, {}), (0, C.jsx)(an, {
                                    children: (0, C.jsx)(ot, {
                                        text: "REGISTER NOW",
                                        onClick: () => {
                                            if (t.current) {
                                                const n = .2 * -window.innerHeight,
                                                    e = t.current.getBoundingClientRect().top + window.scrollY + n;
                                                window.scrollTo({
                                                    top: e,
                                                    behavior: "smooth"
                                                })
                                            }
                                        }
                                    })
                                })]
                            }), (0, C.jsx)("div", {
                                className: o,
                                initial: "hidden",
                                whileInView: "visible",
                                viewport: {
                                    once: !0,
                                    amount: .3
                                },
                                variants: $t,
                                children: (0, C.jsx)("div", {
                                    className: A,
                                    children: (0, C.jsxs)("div", {
                                        className: c,
                                        children: [(0, C.jsxs)("div", {
                                            className: u,
                                            children: ["Registration & Abstract Submission Deadline: ", (0, C.jsx)("span", {
                                                children: "20th November, 11:59PM"
                                            })]
                                        }), (0, C.jsxs)("div", {
                                            className: "".concat(d),
                                            children: [(0, C.jsx)("img", {
                                                src: w,
                                                className: l,
                                                alt: ""
                                            }), (0, C.jsx)("img", {
                                                src: j,
                                                className: p,
                                                alt: ""
                                            }), (0, C.jsx)("div", {
                                                className: x,
                                                children: (0, C.jsxs)("div", {
                                                    className: h,
                                                    children: [(0, C.jsx)(sn, {
                                                        children: "ABOUT US"
                                                    }), (0, C.jsx)(rn, {
                                                        children: "Techfest presents the International Robowars! India's Largest Robot Combat Competition where participants from around the globe battle each other for the coveted Robowars Champion Title. Witness sparks fly as metal crushes metal in the most glorious battles interspersed with magnificent artist performances for non-stop entertainment."
                                                    })]
                                                })
                                            })]
                                        })]
                                    })
                                })
                            }), (0, C.jsx)("div", {
                                ref: t,
                                children: (0, C.jsxs)(on, {
                                    children: [(0, C.jsx)(Q.A, {
                                        text: "CATEGORIES"
                                    }), (0, C.jsx)(N, {})]
                                })
                            }), (0, C.jsx)(Q.A, {
                                text: "INTERNATIONAL COLLABORATIONS"
                            }), (0, C.jsx)("div", {
                                className: g,
                                children: (0, C.jsx)("div", {
                                    className: b,
                                    children: (0, C.jsx)("a", {
                                        href: "https://olympics.tech",
                                        target: "_blank",
                                        children: (0, C.jsx)("img", {
                                            src: Dt,
                                            alt: "Technical Partner",
                                            className: v
                                        })
                                    })
                                })
                            }), (0, C.jsx)(Q.A, {
                                text: "TECHNICAL PARTNER"
                            }), (0, C.jsx)("div", {
                                className: g,
                                children: (0, C.jsx)("div", {
                                    className: b,
                                    children: (0, C.jsx)("a", {
                                        href: "https://www.instagram.com/botleague/",
                                        target: "_blank",
                                        children: (0, C.jsx)("img", {
                                            src: qt,
                                            alt: "International Partner",
                                            className: v
                                        })
                                    })
                                })
                            }), (0, C.jsxs)(An, {
                                children: [(0, C.jsx)(Q.A, {
                                    text: "OUR REACH"
                                }), (0, C.jsx)(V, {})]
                            }), (0, C.jsx)("div", {
                                className: m,
                                children: (0, C.jsxs)("div", {
                                    className: f,
                                    children: [(0, C.jsxs)("span", {
                                        children: ["Dhruvam Vaghasiya", (0, C.jsx)("br", {}), (0, C.jsx)("a", {
                                            href: "tel:+919359243212",
                                            children: "+91 9359243212"
                                        }), "dhruvam@techfest.org"]
                                    }), (0, C.jsxs)("span", {
                                        children: ["Prajwal Talwalkar", (0, C.jsx)("br", {}), (0, C.jsx)("a", {
                                            href: "tel:+919423115250",
                                            children: "+91 9423115250"
                                        }), "prajwal@techfest.org"]
                                    })]
                                })
                            }), (0, C.jsx)(cn, {
                                autoPlay: !0,
                                loop: !0,
                                muted: !0,
                                playsInline: !0,
                                children: (0, C.jsx)("source", {
                                    src: St,
                                    type: "video/mp4"
                                })
                            })]
                        })
                    })
                },
                nn = s.Ay.div(kt || (kt = (0, a.A)(["\n  text-align: center;\n  background: #1b010c;\n  overflow-x: hidden;\n  z-index: -1;\n"]))),
                en = s.Ay.div(Vt || (Vt = (0, a.A)(["\n  min-height: 100vh;\n  position: relative;\n  width: auto;\n  height: auto;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n\n  @media (max-width: 1024px) {\n    min-height: 0vh;\n    height: 60vh;\n  }\n\n  @media (max-width: 768px) {\n    min-height: 0vh;\n    height: 45vh;\n  }\n\n  @media (max-width: 480px) {\n    min-height: 0vh;\n    height: 30vh;\n  }\n"]))),
                an = s.Ay.div(Lt || (Lt = (0, a.A)(["\n  position: absolute;\n  width: 100%;\n  bottom: -3rem;\n  display: flex;\n  justify-content: center;\n\n  @media (max-width: 1024px) {\n    bottom: -5rem;\n  }\n\n  @media (max-width: 1024px) {\n    bottom: -5rem;\n  }\n\n  @media (max-width: 480px) {\n    bottom: -4rem;\n    height: 10vh;\n  }\n"]))),
                sn = ((0, s.Ay)(r.P.div)(Mt || (Mt = (0, a.A)(["\n  position: relative;\n  width: 100%;\n  min-height: auto;\n  top: 10rem;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n\n  @media (max-width: 480px) {\n    min-height: 34vh;\n  }\n"]))), s.Ay.h1(Yt || (Yt = (0, a.A)(["\n  position: absolute;\n  top: 3px;\n  font-size: 40px;\n  font-weight: 700;\n  color: #fff;\n\n  text-shadow: 0 0 7.7px #fff;\n\n  z-index: 10;\n\n  @media (max-width: 768px) {\n    font-size: 30px;\n    top: 0.5rem;\n  }\n\n  @media (max-width: 480px) {\n    font-size: 20px;\n    top: 1rem;\n  }\n"])))),
                rn = s.Ay.span(Ft || (Ft = (0, a.A)(["\n  position: absolute;\n  font-size: 28px;\n  color: #fff;\n  margin-top: 3rem;\n  line-height: 97%;\n  width: 60vw;\n\n  @media (max-width: 1024px) {\n    font-size: 24px;\n    margin-top: 0;\n    top: 6rem;\n  }\n\n  @media (max-width: 768px) {\n    font-size: 18px;\n    margin-top: 0;\n    top: 5rem;\n  }\n\n  @media (max-width: 480px) {\n    font-size: 14px;\n    margin-top: 0;\n    top: 4rem;\n  }\n"]))),
                on = (0, s.Ay)(r.P.div)(Ut || (Ut = (0, a.A)(["\n  min-height: 8 0vh;\n  display: flex;\n  flex-direction: column;\n  justify-content: flex-start;\n  // align-items: center;\n"]))),
                An = (0, s.Ay)(r.P.div)(Gt || (Gt = (0, a.A)([""]))),
                cn = ((0, s.Ay)(r.P.div)(_t || (_t = (0, a.A)(["\n  min-height: 100vh;\n"]))), s.Ay.video(Jt || (Jt = (0, a.A)(["\n  position: fixed;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  height: auto;\n  z-index: 100;\n  object-fit: cover;\n  opacity: 0.3; /* blend level with bg color */\n  mix-blend-mode: lighten; /* makes it merge with the bg purple/red tones */\n  pointer-events: none; /* ensures video doesn't block clicks */\n\n  @media (max-width: 768px) {\n    opacity: 0.35;\n  }\n"]))))
        },
        19927: (t, n, e) => {
            e.d(n, {
                E: () => d
            });
            var a = e(34930),
                i = e(40293),
                s = e(9565),
                r = e(3077),
                o = e(97070);

            function A(t, n) {
                [...n].reverse().forEach((e => {
                    const a = t.getVariant(e);
                    a && (0, r.U)(t, a), t.variantChildren && t.variantChildren.forEach((t => {
                        A(t, n)
                    }))
                }))
            }

            function c() {
                let t = !1;
                const n = new Set,
                    e = {
                        subscribe: t => (n.add(t), () => {
                            n.delete(t)
                        }),
                        start(e, a) {
                            (0, s.V)(t, "controls.start() should only be called after a component has mounted. Consider calling within a useEffect hook.");
                            const i = [];
                            return n.forEach((t => {
                                i.push((0, o._)(t, e, {
                                    transitionOverride: a
                                }))
                            })), Promise.all(i)
                        },
                        set: e => ((0, s.V)(t, "controls.set() should only be called after a component has mounted. Consider calling within a useEffect hook."), n.forEach((t => {
                            ! function(t, n) {
                                Array.isArray(n) ? A(t, n) : "string" === typeof n ? A(t, [n]) : (0, r.U)(t, n)
                            }(t, e)
                        }))),
                        stop() {
                            n.forEach((t => {
                                ! function(t) {
                                    t.values.forEach((t => t.stop()))
                                }(t)
                            }))
                        },
                        mount: () => (t = !0, () => {
                            t = !1, e.stop()
                        })
                    };
                return e
            }

            function d() {
                const t = (0, a.M)(c);
                return (0, i.E)(t.mount, []), t
            }
        }
    }
]);
//# sourceMappingURL=60.563e592d.chunk.js.map