"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
    [641], {
        19927: (e, t, n) => {
            n.d(t, {
                E: () => d
            });
            var i = n(34930),
                s = n(40293),
                a = n(9565),
                r = n(3077),
                o = n(97070);

            function c(e, t) {
                [...t].reverse().forEach((n => {
                    const i = e.getVariant(n);
                    i && (0, r.U)(e, i), e.variantChildren && e.variantChildren.forEach((e => {
                        c(e, t)
                    }))
                }))
            }

            function l() {
                let e = !1;
                const t = new Set,
                    n = {
                        subscribe: e => (t.add(e), () => {
                            t.delete(e)
                        }),
                        start(n, i) {
                            (0, a.V)(e, "controls.start() should only be called after a component has mounted. Consider calling within a useEffect hook.");
                            const s = [];
                            return t.forEach((e => {
                                s.push((0, o._)(e, n, {
                                    transitionOverride: i
                                }))
                            })), Promise.all(s)
                        },
                        set: n => ((0, a.V)(e, "controls.set() should only be called after a component has mounted. Consider calling within a useEffect hook."), t.forEach((e => {
                            ! function(e, t) {
                                Array.isArray(t) ? c(e, t) : "string" === typeof t ? c(e, [t]) : (0, r.U)(e, t)
                            }(e, n)
                        }))),
                        stop() {
                            t.forEach((e => {
                                ! function(e) {
                                    e.values.forEach((e => e.stop()))
                                }(e)
                            }))
                        },
                        mount: () => (e = !0, () => {
                            e = !1, n.stop()
                        })
                    };
                return n
            }

            function d() {
                const e = (0, i.M)(l);
                return (0, s.E)(e.mount, []), e
            }
        },
        91052: (e, t, n) => {
            n.r(t), n.d(t, {
                default: () => se
            });
            var i = n(57528),
                s = n(65043),
                a = n(19927),
                r = n(75030),
                o = n(1529),
                c = n(75200),
                l = n(53183),
                d = n(1045);
            const p = {
                landingSection: "IDRL_landingSection__Gq6Up",
                landingBg: "IDRL_landingBg__I2THd",
                drone: "IDRL_drone__okLJ4",
                mainDrone: "IDRL_mainDrone__m6lwR",
                droneLight: "IDRL_droneLight__-RefJ",
                aboutus: "IDRL_aboutus__WYVFu",
                specsSection: "IDRL_specsSection__15qqC",
                specs: "IDRL_specs__hk4j7",
                specsBox: "IDRL_specsBox__vITKX",
                frame: "IDRL_frame__64S0F",
                elecs: "IDRL_elecs__I02SY",
                motors: "IDRL_motors__6ArUa",
                batts: "IDRL_batts__NZQND",
                props: "IDRL_props__lbT1k",
                trackBtn: "IDRL_trackBtn__R7x29",
                instructionsBtn: "IDRL_instructionsBtn__MTHEc",
                pastDrivers: "IDRL_pastDrivers__V8CtO",
                pastDriversContainer: "IDRL_pastDriversContainer__seFRs",
                driverFrame: "IDRL_driverFrame__zc+ZL",
                partners: "IDRL_partners__yxUEp",
                partnersLogo: "IDRL_partnersLogo__lpFQP",
                faqsSection: "IDRL_faqsSection__Rr4Pj",
                faqs: "IDRL_faqs__S5N9d",
                faqItem: "IDRL_faqItem__RetZT",
                faqTitle: "IDRL_faqTitle__tL2WZ",
                faqContent: "IDRL_faqContent__AmjrJ",
                faqInner: "IDRL_faqInner__rij3f",
                icon: "IDRL_icon__dYMhw",
                cont: "IDRL_cont__LTAC0",
                wrapper: "IDRL_wrapper__PjE-t",
                rightPanel: "IDRL_rightPanel__niEeu",
                customBoxWrapper: "IDRL_customBoxWrapper__Iv75X",
                leftShutter: "IDRL_leftShutter__FsCMx",
                rightShutter: "IDRL_rightShutter__kERX3",
                customBox: "IDRL_customBox__Q148T",
                content: "IDRL_content__mxErJ",
                mapWrapper: "IDRL_mapWrapper__36E2z",
                tabMenu: "IDRL_tabMenu__fSh1j",
                tabButton: "IDRL_tabButton__7zLRH",
                leftPanel: "IDRL_leftPanel__dGLV7",
                mainImg: "IDRL_mainImg__XLFVr",
                desc: "IDRL_desc__hX9TE",
                regBtn: "IDRL_regBtn__bFOq5",
                downloadBtn: "IDRL_downloadBtn__QvkQH",
                whatsappBtn: "IDRL_whatsappBtn__n0lI+",
                contactsContainer: "IDRL_contactsContainer__-mwF0",
                contact: "IDRL_contact__bN45L",
                shine: "IDRL_shine__210j4",
                bgCanvas: "IDRL_bgCanvas__OBrEF",
                droneImg: "IDRL_droneImg__P3kah",
                popupOverlay: "IDRL_popupOverlay__rw+17",
                fadeIn: "IDRL_fadeIn__pxKyt",
                rulesPopup: "IDRL_rulesPopup__EwP+3",
                popupCloseBtn: "IDRL_popupCloseBtn__L-pAq",
                rulesTextSec: "IDRL_rulesTextSec__M3SEv",
                rulesText: "IDRL_rulesText__Aqw7G",
                rules: "IDRL_rules__o4pbS",
                rulesButton: "IDRL_rulesButton__Bt32o",
                equipmentsBtn: "IDRL_equipmentsBtn__MzJTk",
                leftCloseOpen: "IDRL_leftCloseOpen__7F7Sy",
                rightCloseOpen: "IDRL_rightCloseOpen__poD70"
            };
            var h = n(85921);
            const x = n.p + "static/media/leftShutter.237e0bff9bfa0b14a48eb1a310e48b79.svg";
            const m = n.p + "static/media/rightShutter.25e6891ef18233677a72cc8a75b2e9a8.svg",
                u = n.p + "static/media/bgImage.0ea91ade702e68bf9051.png";
            const f = n.p + "static/media/drone_blue.24cd02a47cfceb53a5e3d4628981e0dd.svg";
            const g = n.p + "static/media/drone_red.8a1b501cdb2eac53eb8135ee31d98230.svg",
                _ = n.p + "static/media/light.ff1eba337937040407f5.png",
                b = n.p + "static/media/mainDrone.733fc8399062e0204c29.png";
            var w = n(70579);
            const j = [{
                title: "Is there a qualifying to be able to participate in the race?",
                content: (0, w.jsxs)(w.Fragment, {
                    children: ["Yes, you have demonstrate the ability to fly an FPV drone in the beginner qualifier on 22 Dec 2026. Check schedule tab.", (0, w.jsx)("br", {}), "Race is open to everyone internationally.", (0, w.jsx)("br", {}), "PREREQUISITES:", (0, w.jsx)("br", {}), (0, w.jsx)("br", {}), "You must meet specs.", (0, w.jsx)("br", {}), "You must clear Beginner Qualifier.", (0, w.jsx)("br", {}), "You must register on ", (0, w.jsx)("a", {
                        href: "https://www.multigp.com/",
                        target: "_blank",
                        children: "MultiGp.com"
                    }), ".", (0, w.jsx)("br", {}), "You must join the race group on the platform"]
                })
            }, {
                title: "Is there a limit on practice?",
                content: (0, w.jsxs)(w.Fragment, {
                    children: ["Yes. Each pilot may fly up to 20 practice packs total over both practice days combined. This rule will be strictly enforced. The event will use ", (0, w.jsx)("a", {
                        href: "https://www.multigp.com/zippyq/",
                        target: "_blank",
                        children: "Zippy Q"
                    }), " for tracking."]
                })
            }, {
                title: "Are LEDs Mandatory?",
                content: (0, w.jsxs)(w.Fragment, {
                    children: ["Yes, LEDs are mandatory on all four arms of the drone.", (0, w.jsx)("br", {}), "You may use red, green, or blue LEDs, and you can switch between them."]
                })
            }, {
                title: "What is the race format?",
                content: (0, w.jsxs)(w.Fragment, {
                    children: ["3-Lap Qualifier for seeding (Staggered Start)", (0, w.jsx)("br", {}), "Double Elimination, 4-up bracket", (0, w.jsx)("br", {}), "Heads-up start (Holeshot time applies)", (0, w.jsx)("br", {}), "Refer to Rulebook Section 7.9.1 for full details."]
                })
            }, {
                title: "What is holeshot?",
                content: (0, w.jsxs)(w.Fragment, {
                    children: ["Lap 0, as shown in the timer.", (0, w.jsx)("br", {}), "Timing begins from the race start beep until you cross the Start/Finish Gate."]
                })
            }, {
                title: "How do i set up everything for the Spec race in betaflight?",
                content: (0, w.jsxs)(w.Fragment, {
                    children: ["Please refer to the ", (0, w.jsx)("a", {
                        href: "https://youtu.be/4tb6KJNfOJg?si=-DkgsP01vxocbaQu",
                        target: "_blank",
                        children: "Official Setup video"
                    }), " for complete instructions."]
                })
            }];
            const v = n.p + "static/media/bottomRightCorner.9fcb67a8fa283376e25da89569bb3874.svg";
            const y = n.p + "static/media/topLeftCorner.083e3b594667aee56e0d3acd5723f61c.svg";
            var I, L, R, D, S;
            const k = "polygon(300px 0%, calc(100% - 0px) 0%, 100% 0px, 100% calc(100% - 15px), calc(100% - 200px) 100%, 00px 100%, 0% calc(100% - 0px), 0% 15px)",
                N = "polygon(300px 0%, calc(100% - 0px) 0%, 100% 0px, 100% calc(100% - 15px), calc(100% - 200px) 100%, 00px 100%, 0% calc(100% - 0px), 0% 15px)",
                E = 1.7,
                C = [0, .29, .43, .68, 1],
                F = {
                    hidden: {
                        opacity: 0,
                        scaleX: 0,
                        y: 50,
                        clipPath: k
                    },
                    visible: {
                        opacity: [0, 1, 1, 1, 1],
                        scaleX: [0, 0, .1, .1, 1],
                        clipPath: [k, k, k, k, "polygon(17.5px 0%, calc(100% - 15px) 0%, 100% 15px, 100% calc(100% - 15px), calc(100% - 15px) 100%, 15px 100%, 0% calc(100% - 15px), 0% 17.5px)"],
                        y: [50, 0, 0, 0, 0],
                        transition: {
                            duration: E,
                            times: C,
                            ease: "easeInOut"
                        }
                    }
                },
                P = {
                    hidden: {
                        opacity: 0,
                        scaleX: 0,
                        y: 50,
                        clipPath: N
                    },
                    visible: {
                        opacity: [0, 1, 1, 1, 1],
                        scaleX: [0, 0, .1, .1, 1],
                        clipPath: [N, N, N, N, "polygon(8px 0%, calc(100% - 8px) 0%, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0% calc(100% - 8px), 0% 8px)"],
                        y: [50, 0, 0, 0, 0],
                        transition: {
                            duration: E,
                            times: C,
                            ease: "easeInOut"
                        }
                    }
                },
                A = {
                    hidden: {
                        opacity: 0
                    },
                    visible: {
                        opacity: [0, 0, 0, 0, 1],
                        transition: {
                            duration: E,
                            times: C,
                            ease: "easeIn"
                        }
                    }
                },
                B = {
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
                            duration: E,
                            times: C,
                            ease: "easeInOut"
                        }
                    }
                },
                T = {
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
                            duration: E,
                            times: C,
                            ease: "easeInOut"
                        }
                    }
                },
                q = e => {
                    let {
                        text: t,
                        onClick: n
                    } = e;
                    const [i, a] = (0, s.useState)(window.innerWidth <= 480);
                    return (0, s.useEffect)((() => {
                        const e = () => {
                            a(window.innerWidth <= 480)
                        };
                        return window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
                    }), []), (0, w.jsx)(w.Fragment, {
                        children: i ? (0, w.jsxs)(z, {
                            initial: "hidden",
                            whileInView: "visible",
                            viewport: {
                                once: !0,
                                margin: "0px 0px -100px 0px"
                            },
                            onClick: n,
                            children: [(0, w.jsx)(O, {
                                variants: P
                            }), (0, w.jsx)(W, {
                                src: y,
                                variants: B
                            }), (0, w.jsx)(M, {
                                src: v,
                                variants: T
                            }), (0, w.jsx)(V, {
                                variants: A,
                                children: t
                            })]
                        }) : (0, w.jsxs)(z, {
                            initial: "hidden",
                            whileInView: "visible",
                            viewport: {
                                once: !0,
                                margin: "0px 0px -100px 0px"
                            },
                            onClick: n,
                            children: [(0, w.jsx)(O, {
                                variants: F
                            }), (0, w.jsx)(W, {
                                src: y,
                                variants: B
                            }), (0, w.jsx)(M, {
                                src: v,
                                variants: T
                            }), (0, w.jsx)(V, {
                                variants: A,
                                children: t
                            })]
                        })
                    })
                },
                z = (0, o.Ay)(r.P.button)(I || (I = (0, i.A)(["\n  transform-origin: center;\n  position: absolute;\n  top: 600px;\n\n  display: flex;\n  justify-content: center;\n  align-items: center;\n\n  z-index: 30;\n\n  padding: 0px 45px;\n  background-color: #09090901;\n  // backdrop-filter: blur(2px);\n  // filter: drop-shadow(0px 4px 20px #1F26871a);\n  // box-shadow: inset 0 0 16px 0 #ffffff26;\n\n  border: none;\n  cursor: pointer;\n  outline: none;\n  // clip-path: polygon(17.5px 0%, calc(100% - 15px) 0%, 100% 15px, 100% calc(100% - 15px), calc(100% - 15px) 100%, 15px 100%, 0% calc(100% - 15px), 0% 16.5px);\n\n  &:hover {\n\n  }\n\n  @media (max-width: 1024px) {\n    top: 75vh;\n  }\n\n  @media (max-width: 480px) {\n    padding: 0px 40px;\n    top: 33vh;\n    // clip-path: polygon(17.5px 0%, calc(100% - 15px) 0%, 100% 15px, 100% calc(100% - 15px), calc(100% - 15px) 100%, 15px 100%, 0% calc(100% - 15px), 0% 16.5px);\n    width: 50%;\n    height: auto;\n  }\n"]))),
                W = (0, o.Ay)(r.P.img)(L || (L = (0, i.A)(["\n  position: absolute;\n  top: 0;\n  left: 0;\n  filter: drop-shadow(0px 0px 4px #fff);\n  translate: -4px -4px;\n\n  @media (max-width: 480px) {\n    width: 11%;\n    translate: -1.5px -1.5px;\n  }\n\n\n  // &::before {\n  //   content: '';\n  //   position: absolute;\n  //   top: 0;\n  //   left: 0;\n  //   width: 25px;\n  //   height: 45px;\n  //   border-top: 3px solid white;\n  //   border-left: 3px solid white;\n  //   background: linear-gradient(135deg, transparent 0%, transparent 10%, white 10%, white 20%, transparent 20%, transparent 100%);\n  // }\n"]))),
                M = (0, o.Ay)(r.P.img)(R || (R = (0, i.A)(["\n  position: absolute;\n  bottom: 0;\n  right: 0;\n  filter: drop-shadow(0px 0px 4px #fff);\n  translate: 4px 4px;\n\n  @media (max-width: 480px) {\n    width: 11%;\n    translate: 1.5px 1.5px;\n  }\n\n\n  // &::after {\n  //   content: '';\n  //   position: absolute;\n  //   bottom: 0;\n  //   right: 0;\n  //   width: 25px;\n  //   height: 45px;\n  //   border-bottom: 3px solid white;\n  //   border-right: 3px solid white;\n  //   background: linear-gradient(135deg, transparent 0%, transparent 80%, white 80%, white 90%, transparent 90%, transparent 100%);\n  // }\n"]))),
                O = (0, o.Ay)(r.P.div)(D || (D = (0, i.A)(["\n  position: absolute;\n  width: 100%;\n  height: 100%;\n\n  backdrop-filter: blur(2px);\n  background-color: #0091FF14;\n  filter: drop-shadow(0px 4px 20px #1F26871a); /* soft red glow */\n  box-shadow: inset 0 0 16px 0 #ffffff26;\n  z-index: -1;\n  // clip-path: polygon(17.5px 0%, calc(100% - 15px) 0%, 100% 15px, 100% calc(100% - 15px), calc(100% - 15px) 100%, 15px 100%, 0% calc(100% - 15px), 0% 17.5px);\n"]))),
                V = (0, o.Ay)(r.P.h1)(S || (S = (0, i.A)(["\n  position: relative;\n  font-size: 30px;\n  font-weight: 700;\n  color: #fff;\n  pointer-events: none;\n\n  @media (max-width: 1024px) {\n    font-size: 24px;\n  }\n\n  @media (max-width: 480px) {\n    font-size: 10px;\n  }\n"]))),
                G = n.p + "static/media/driver1.1ff64240c0b70196a4ed.png",
                K = n.p + "static/media/driver3.e870821d4504959ddd77.png",
                H = n.p + "static/media/airbusLogo.abd2840f7a5368a357ed.png",
                Q = n.p + "static/media/droneFrame.75eed0dad29b3a1b0483.png",
                U = n.p + "static/media/elecsFrame.d2929083dffc18cbdaa8.png",
                Y = n.p + "static/media/motorsFrame.07932089fbd77ac69c6c.png",
                X = n.p + "static/media/battsFrame.8283cfac61838f2a88b6.png",
                Z = n.p + "static/media/propsFrame.d97c3fa393064afd84e8.png";
            var J, $;
            const ee = {
                    hidden: {
                        y: "100vh"
                    },
                    visible: {
                        y: ["100vh", "-5vh", "0"],
                        transition: {
                            duration: 1.4,
                            ease: ["easeOut", "easeInOut"]
                        }
                    }
                },
                te = {
                    hidden: {
                        opacity: 0,
                        y: -8
                    },
                    appear: {
                        opacity: .7,
                        y: 0,
                        transition: {
                            duration: 1,
                            ease: "easeIn"
                        }
                    },
                    flicker: {
                        opacity: [.7, .7, .7, 0, .7, .7, .2, .7, 0, .7],
                        transition: {
                            duration: 3,
                            ease: "linear",
                            repeat: 1 / 0,
                            times: [0, .1, .2, .25, .3, .6, .7, .8, .85, 1]
                        }
                    }
                },
                ne = o.I4.div(J || (J = (0, i.A)(["\n    text-align: center;\n    background-color: #0F0620;\n"]))),
                ie = o.I4.h1($ || ($ = (0, i.A)(["\n    margin: 0;\n    position: absolute;\n    z-index: 100;\n    color: white;\n    top: 50vh;\n    font-size: 50px;\n    text-shadow: 0 0 10px #fffffffe;\n\n    @media (max-width: 1024px) {\n        font-size: 30px;\n    }\n\n    @media (max-width: 480px) {\n        top: 20vh;\n        font-size: 15px;\n    }\n"]))),
                se = () => {
                    const [e, t] = (0, s.useState)([]), [n, i] = (0, s.useState)(!1), [o, v] = (0, s.useState)(null), [y, I] = (0, s.useState)(!1), {
                        googleSignIn: L,
                        user: R
                    } = (0, l.o)(), D = (0, s.useRef)(null), S = (0, s.useRef)(0), k = (0, s.useRef)(null), N = (0, s.useRef)(null), E = (0, d.Zp)(), [C, F] = (0, s.useState)(window.innerWidth <= 480);
                    (0, s.useEffect)((() => {
                        const e = () => {
                            F(window.innerWidth <= 480)
                        };
                        return window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
                    }), []), (0, s.useEffect)((() => (document.body.style.overflow = y ? "hidden" : "unset", () => {
                        document.body.style.overflow = "unset"
                    })), [y]);
                    null === R || void 0 === R || R.email;
                    const P = (0, a.E)(),
                        A = (0, a.E)();
                    (0, s.useEffect)((() => {
                        (async () => {
                            i(!0), await P.start("visible"), await A.start("appear"), i(!1), A.start("flicker")
                        })()
                    }), [P, A]), (0, s.useEffect)((() => (document.body.style.overflow = n ? "hidden" : "auto", () => {
                        document.body.style.overflow = "auto"
                    })), [n]);
                    const B = C ? {
                        trailLength: 50,
                        spiralRadius: 120,
                        spiralSpeed: .001,
                        verticalSpeed: 1.5,
                        lineWidth: 5,
                        glowSize: 15,
                        imageSize: 40,
                        colors: {
                            left: "#00f2ff",
                            right: "#ff0055"
                        }
                    } : {
                        trailLength: 50,
                        spiralRadius: 450,
                        spiralSpeed: .001,
                        verticalSpeed: 1.5,
                        lineWidth: 5,
                        glowSize: 15,
                        imageSize: 40,
                        colors: {
                            left: "#00f2ff",
                            right: "#ff0055"
                        }
                    };
                    return (0, s.useEffect)((() => {
                        const e = D.current,
                            t = e.getContext("2d");
                        let n, i = [],
                            s = [],
                            a = 0;
                        const r = () => {
                                const n = window.devicePixelRatio || 1;
                                e.width = window.innerWidth * n, e.height = window.innerHeight * n, t.scale(n, n), e.style.width = "".concat(window.innerWidth, "px"), e.style.height = "".concat(window.innerHeight, "px"), a = document.documentElement.scrollHeight - window.innerHeight
                            },
                            o = () => {
                                S.current = window.scrollY
                            };
                        window.addEventListener("resize", r), window.addEventListener("scroll", o), r();
                        const c = () => {
                            const e = window.innerWidth,
                                r = window.innerHeight,
                                o = e / 2,
                                l = S.current;
                            t.clearRect(0, 0, e, r);
                            const d = .2 * r + (a > 0 ? Math.min(Math.max(l / a, 0), 1) - .2 : 0) * (.8 * r),
                                p = l * B.spiralSpeed,
                                h = o + Math.cos(p) * B.spiralRadius,
                                x = d,
                                m = o + Math.cos(p + Math.PI) * B.spiralRadius,
                                u = d;
                            i.push({
                                x: h,
                                y: x + 40
                            }), s.push({
                                x: m,
                                y: u + 40
                            }), i.length > B.trailLength && i.shift(), s.length > B.trailLength && s.shift();
                            const f = (e, n) => {
                                if (!(e.length < 2)) {
                                    t.beginPath(), t.moveTo(e[0].x, e[0].y);
                                    for (let n = 1; n < e.length; n++) t.lineTo(e[n].x, e[n].y);
                                    t.lineCap = "round", t.lineJoin = "round", t.lineWidth = B.lineWidth, t.strokeStyle = n, t.shadowBlur = B.glowSize, t.shadowColor = n, t.stroke(), t.shadowBlur = 0
                                }
                            };
                            f(i, B.colors.left), f(s, B.colors.right), k.current && (k.current.style.transform = "translate(".concat(h - B.imageSize / 2, "px, ").concat(x - B.imageSize / 2, "px)")), N.current && (N.current.style.transform = "translate(".concat(m - B.imageSize / 2, "px, ").concat(u - B.imageSize / 2, "px)")), n = requestAnimationFrame(c)
                        };
                        return c(), () => {
                            window.removeEventListener("resize", r), window.removeEventListener("scroll", o), cancelAnimationFrame(n)
                        }
                    }), []), (0, w.jsxs)(ne, {
                        children: [(0, w.jsxs)(w.Fragment, {
                            children: [(0, w.jsx)("canvas", {
                                ref: D,
                                className: p.bgCanvas
                            }), (0, w.jsx)("img", {
                                ref: k,
                                src: f,
                                alt: "drone 1",
                                className: p.droneImg,
                                style: {
                                    color: B.colors.left
                                }
                            }), (0, w.jsx)("img", {
                                ref: N,
                                src: g,
                                alt: "drpne 2",
                                className: p.droneImg,
                                style: {
                                    color: B.colors.right
                                }
                            })]
                        }), (0, w.jsxs)("div", {
                            className: p.landingSection,
                            children: [(0, w.jsxs)(r.P.div, {
                                className: p.drone,
                                initial: "hidden",
                                animate: P,
                                variants: ee,
                                children: [(0, w.jsx)(r.P.img, {
                                    src: _,
                                    alt: "drone light",
                                    className: p.droneLight,
                                    initial: "hidden",
                                    animate: A,
                                    variants: te
                                }), (0, w.jsx)(r.P.img, {
                                    src: b,
                                    alt: "main drone",
                                    className: p.mainDrone
                                })]
                            }), (0, w.jsxs)(ie, {
                                children: ["INTERNATIONAL", (0, w.jsx)("br", {}), "DRONE-RACING", (0, w.jsx)("br", {}), "LEAGUE"]
                            }), null === R ? (0, w.jsx)(q, {
                                text: "REGISTER NOW",
                                onClick: () => (async () => {
                                    try {
                                        await L()
                                    } catch (e) {
                                        console.log(e)
                                    }
                                })()
                            }) : e.is_registered ? (0, w.jsx)(q, {
                                text: "registered"
                            }) : e.closed ? (0, w.jsx)("div", {
                                className: p.closed,
                                children: "Closed"
                            }) : (0, w.jsx)(q, {
                                text: "REGISTER NOW",
                                onClick: () => {
                                    E("register")
                                }
                            }), (0, w.jsx)("button", {
                                className: p.equipmentsBtn,
                                onClick: () => {
                                    window.open("https://forms.gle/34MxwDpCkujoGYgc6", "_blank")
                                },
                                children: (0, w.jsx)("h1", {
                                    children: "EQUIPMENTS FORM"
                                })
                            }), (0, w.jsx)(r.P.img, {
                                src: u,
                                className: p.landingBg
                            })]
                        }), (0, w.jsx)(h.A, {
                            text: "about us"
                        }), (0, w.jsx)("div", {
                            className: p.aboutus,
                            children: (0, w.jsx)("div", {
                                className: p.cont,
                                children: (0, w.jsx)("div", {
                                    className: p.wrapper,
                                    children: (0, w.jsx)("div", {
                                        className: p.rightPanel,
                                        children: (0, w.jsxs)("div", {
                                            className: "".concat(p.customBoxWrapper),
                                            children: [(0, w.jsx)("img", {
                                                src: x,
                                                className: p.leftShutter,
                                                alt: ""
                                            }), (0, w.jsx)("img", {
                                                src: m,
                                                className: p.rightShutter,
                                                alt: ""
                                            }), (0, w.jsx)("div", {
                                                className: p.customBox,
                                                children: (0, w.jsxs)("div", {
                                                    className: p.content,
                                                    children: ["The International FPV Drone Racing League is back at Techfest, IIT Bombay! Prepare to witness one of the most thrilling aerial racing spectacles as high-speed FPV drones blaze through a demanding, precision-crafted track.", (0, w.jsx)("br", {}), (0, w.jsx)("br", {}), "Design and build your own FPV drone to go head-to-head with top pilots from around the world. Feel the adrenaline surge as you race through custom-designed courses at lightning\xa0speed!"]
                                                })
                                            })]
                                        })
                                    })
                                })
                            })
                        }), (0, w.jsx)("button", {
                            className: p.instructionsBtn,
                            onClick: () => {
                                window.open("https://chat.whatsapp.com/KOXZVLFQYMm8GOK6QKeF9u", "_blank")
                            },
                            children: (0, w.jsx)("h1", {
                                children: "WHATSAPP GROUP"
                            })
                        }), (0, w.jsx)("button", {
                            className: p.instructionsBtn,
                            onClick: () => {
                                I(!0)
                            },
                            children: (0, w.jsx)("h1", {
                                children: "Instructions to get ready for race"
                            })
                        }), (0, w.jsxs)("div", {
                            className: p.specsSection,
                            children: [(0, w.jsx)(h.A, {
                                text: "specifications"
                            }), (0, w.jsxs)("div", {
                                className: p.specs,
                                children: [(0, w.jsxs)("div", {
                                    className: "".concat(p.specsBox, " ").concat(p.frame),
                                    children: [(0, w.jsx)("h1", {
                                        style: {
                                            color: "white",
                                            margin: 0
                                        },
                                        children: "frame"
                                    }), (0, w.jsx)("img", {
                                        src: Q,
                                        alt: "drone frame"
                                    }), (0, w.jsxs)("div", {
                                        children: ["Any 5 inch frame, weighing minimum 500 grams AUW", (0, w.jsx)("br", {}), "Addressable LEDs required"]
                                    })]
                                }), (0, w.jsxs)("div", {
                                    className: "".concat(p.specsBox, " ").concat(p.elecs),
                                    children: [(0, w.jsx)("h1", {
                                        style: {
                                            color: "white",
                                            margin: 0
                                        },
                                        children: "electronics"
                                    }), (0, w.jsx)("img", {
                                        src: U,
                                        alt: "electronics"
                                    }), (0, w.jsxs)("div", {
                                        children: ["Any esc with D-shot and RPM limit enabled.", (0, w.jsx)("br", {}), "Any betaflight flight controller.", (0, w.jsx)("br", {}), "Any HDZERO or analog VTX/camera.", (0, w.jsx)("br", {}), "Any control link.", (0, w.jsx)("br", {}), "Betaflight pro spec firmware. Limit 18000* RPM."]
                                    })]
                                }), (0, w.jsxs)("div", {
                                    className: "".concat(p.specsBox, " ").concat(p.motors),
                                    children: [(0, w.jsx)("h1", {
                                        style: {
                                            color: "white",
                                            margin: 0
                                        },
                                        children: "motors"
                                    }), (0, w.jsx)("img", {
                                        src: Y,
                                        alt: "drone frame"
                                    }), (0, w.jsx)("div", {
                                        children: "Any motor with a stator volume the same as 2207 motor or 2306 motor"
                                    })]
                                }), (0, w.jsxs)("div", {
                                    className: "".concat(p.specsBox, " ").concat(p.batts),
                                    children: [(0, w.jsx)("h1", {
                                        style: {
                                            color: "white",
                                            margin: 0
                                        },
                                        children: "batteries"
                                    }), (0, w.jsx)("img", {
                                        src: X,
                                        alt: "drone frame"
                                    }), (0, w.jsx)("div", {
                                        children: "Any 6S 1400MAH capacity or less battery"
                                    })]
                                }), (0, w.jsxs)("div", {
                                    className: "".concat(p.specsBox, " ").concat(p.props),
                                    children: [(0, w.jsx)("h1", {
                                        style: {
                                            color: "white",
                                            margin: 0
                                        },
                                        children: "propellers"
                                    }), (0, w.jsx)("img", {
                                        src: Z,
                                        alt: "drone frame"
                                    }), (0, w.jsx)("div", {
                                        children: "Gemfan hurricane V2 51466 prop, will be available for purchase at venue"
                                    })]
                                })]
                            })]
                        }), (0, w.jsx)("button", {
                            className: p.trackBtn,
                            onClick: () => {
                                window.open("https://docs.google.com/document/d/1U4aL9TgKGdlz1y04VMlKoSLFip_msUySuRq6ZnWwh7k/edit?tab=t.0#heading=h.b1h29mvhgho2", "_blank")
                            },
                            children: (0, w.jsx)("h1", {
                                children: "Rule book"
                            })
                        }), (0, w.jsx)("button", {
                            className: p.trackBtn,
                            onClick: () => {
                                window.open("https://www.multigp.com/multigp-tracks/?trackId=115", "_blank")
                            },
                            children: (0, w.jsx)("h1", {
                                children: "Track"
                            })
                        }), y && (0, w.jsx)("div", {
                            className: p.popupOverlay,
                            children: (0, w.jsxs)("div", {
                                className: p.rulesPopup,
                                children: [(0, w.jsx)("button", {
                                    onClick: () => {
                                        I(!1)
                                    },
                                    className: p.popupCloseBtn,
                                    children: "X"
                                }), (0, w.jsxs)("div", {
                                    className: p.rulesTextSec,
                                    children: [(0, w.jsx)("h1", {
                                        style: {
                                            color: "white"
                                        },
                                        children: "Instructions"
                                    }), (0, w.jsxs)("ul", {
                                        className: p.rulesText,
                                        children: [(0, w.jsx)("li", {
                                            children: "Step1: Make sure you know how to fly an FPV drone."
                                        }), (0, w.jsx)("li", {
                                            children: 'Step2: Make sure you have a drone that meets the specifications for the Spec Race. Refer to the "Specifications" section on this page.'
                                        }), (0, w.jsxs)("li", {
                                            children: ["Step3: Join the ", (0, w.jsx)("a", {
                                                href: "https://www.multigp.com/races/view/?race=30945",
                                                target: "_blank",
                                                children: "race"
                                            }), " on MultiGP.com"]
                                        }), (0, w.jsxs)("li", {
                                            children: ["Step4: Go Through the FAQs on this page. If your query is not answered already, ask in the ", (0, w.jsx)("a", {
                                                href: "https://chat.whatsapp.com/KOXZVLFQYMm8GOK6QKeF9u",
                                                target: "_blank",
                                                children: "Whatsapp Group"
                                            })]
                                        }), (0, w.jsxs)("li", {
                                            children: ["Step5: Pilot Equipment Verification Process", (0, w.jsxs)("ul", {
                                                children: [(0, w.jsx)("li", {
                                                    children: "Fill out the equipment details in the form provided on the Techfest website."
                                                }), (0, w.jsx)("li", {
                                                    children: "After submitting the form, notify the group admins by tagging them in the official WhatsApp group only."
                                                }), (0, w.jsx)("li", {
                                                    children: "Wait 1\u20132 days for verification."
                                                }), (0, w.jsx)("li", {
                                                    children: "Check the \u201cPilot\u2019s Equipment\u201d section in the Google Sheet linked in the WhatsApp group description."
                                                }), (0, w.jsx)("li", {
                                                    children: "If your setup is approved, your name will appear green."
                                                }), (0, w.jsx)("li", {
                                                    children: "If it is not approved, your name will appear red."
                                                })]
                                            })]
                                        }), (0, w.jsxs)("li", {
                                            children: ["Step6: Familiarize yourself with the ", (0, w.jsx)("a", {
                                                href: "https://docs.google.com/document/d/1U4aL9TgKGdlz1y04VMlKoSLFip_msUySuRq6ZnWwh7k/edit?tab=t.0#heading=h.b1h29mvhgho2",
                                                target: "_blank",
                                                children: "race format"
                                            }), ". (Double elimnation brackets section 7.9.2 in rule book)"]
                                        }), (0, w.jsxs)("li", {
                                            children: ["Step7: Read the ", (0, w.jsx)("a", {
                                                href: "https://docs.google.com/document/d/1U4aL9TgKGdlz1y04VMlKoSLFip_msUySuRq6ZnWwh7k/edit?tab=t.0#heading=h.b1h29mvhgho2",
                                                target: "_blank",
                                                children: "Rule Book's"
                                            }), " sections 3, 4, 5, 6 for safety instructions and pilot guidelines."]
                                        }), (0, w.jsx)("li", {
                                            children: "Step8: Read the Schedule tab for the event itinerary."
                                        }), (0, w.jsx)("li", {
                                            children: "Step9: Make sure youre VTX is at 25mW."
                                        }), (0, w.jsx)("li", {
                                            children: "Step10: Practice the track on Velocidrone."
                                        })]
                                    })]
                                })]
                            })
                        }), (0, w.jsxs)("div", {
                            className: p.pastDrivers,
                            children: [(0, w.jsx)(h.A, {
                                text: "past drivers"
                            }), (0, w.jsxs)("div", {
                                className: p.pastDriversContainer,
                                children: [(0, w.jsxs)("div", {
                                    className: "".concat(p.driverFrame, " ").concat(p.driver1),
                                    children: [(0, w.jsx)("img", {
                                        src: G,
                                        alt: "driver 1"
                                    }), (0, w.jsx)("h1", {
                                        children: "Killian Rousseau"
                                    })]
                                }), (0, w.jsxs)("div", {
                                    className: "".concat(p.driverFrame, " ").concat(p.driver3),
                                    children: [(0, w.jsx)("img", {
                                        src: K,
                                        alt: "driver 3"
                                    }), (0, w.jsx)("h1", {
                                        children: "Leon Schubert"
                                    })]
                                })]
                            })]
                        }), (0, w.jsxs)("div", {
                            className: p.faqsSection,
                            children: [(0, w.jsx)(h.A, {
                                text: "faqs"
                            }), (0, w.jsx)("div", {
                                className: p.faqs,
                                children: j.map(((e, t) => (0, w.jsxs)("div", {
                                    className: "".concat(p.faqItem, " ").concat(o === t ? p.open : ""),
                                    children: [(0, w.jsxs)("div", {
                                        className: p.faqTitle,
                                        onClick: () => (e => {
                                            v(o === e ? null : e)
                                        })(t),
                                        children: [e.title, (0, w.jsx)("span", {
                                            className: p.icon,
                                            children: o === t ? (0, w.jsx)(c.wAb, {}) : (0, w.jsx)(c.fK4, {})
                                        })]
                                    }), (0, w.jsx)("div", {
                                        className: p.faqContent,
                                        style: {
                                            maxHeight: o === t ? "500px" : "0px"
                                        },
                                        children: (0, w.jsx)("div", {
                                            className: p.faqInner,
                                            children: e.content
                                        })
                                    })]
                                }, t)))
                            })]
                        }), (0, w.jsxs)("div", {
                            className: p.partners,
                            children: [(0, w.jsx)(h.A, {
                                text: "in association with"
                            }), (0, w.jsx)("div", {
                                className: p.partnersLogo,
                                onClick: () => {
                                    window.open("https://www.airbus.com/en", "_blank")
                                },
                                children: (0, w.jsx)("img", {
                                    src: H
                                })
                            })]
                        }), (0, w.jsx)("div", {
                            className: p.contactsContainer,
                            children: (0, w.jsxs)("div", {
                                className: p.contact,
                                children: [(0, w.jsxs)("span", {
                                    children: ["Jaya Meena", (0, w.jsx)("br", {}), (0, w.jsx)("a", {
                                        href: "tel:+919004619906",
                                        children: "+91 9004619906"
                                    }), "jaya@techfest.org"]
                                }), (0, w.jsxs)("span", {
                                    children: ["Devam Jasani", (0, w.jsx)("br", {}), (0, w.jsx)("a", {
                                        href: "tel:+918469218000",
                                        children: "+91 8469218000"
                                    }), "devam@techfest.org"]
                                })]
                            })
                        })]
                    })
                }
        }
    }
]);
//# sourceMappingURL=641.82df3a37.chunk.js.map