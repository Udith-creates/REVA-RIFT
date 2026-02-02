"use strict";
(self.webpackChunkfrontend = self.webpackChunkfrontend || []).push([
    [426], {
        19927: (e, n, t) => {
            t.d(n, {
                E: () => d
            });
            var a = t(34930),
                s = t(40293),
                r = t(9565),
                i = t(3077),
                A = t(97070);

            function c(e, n) {
                [...n].reverse().forEach((t => {
                    const a = e.getVariant(t);
                    a && (0, i.U)(e, a), e.variantChildren && e.variantChildren.forEach((e => {
                        c(e, n)
                    }))
                }))
            }

            function o() {
                let e = !1;
                const n = new Set,
                    t = {
                        subscribe: e => (n.add(e), () => {
                            n.delete(e)
                        }),
                        start(t, a) {
                            (0, r.V)(e, "controls.start() should only be called after a component has mounted. Consider calling within a useEffect hook.");
                            const s = [];
                            return n.forEach((e => {
                                s.push((0, A._)(e, t, {
                                    transitionOverride: a
                                }))
                            })), Promise.all(s)
                        },
                        set: t => ((0, r.V)(e, "controls.set() should only be called after a component has mounted. Consider calling within a useEffect hook."), n.forEach((e => {
                            ! function(e, n) {
                                Array.isArray(n) ? c(e, n) : "string" === typeof n ? c(e, [n]) : (0, i.U)(e, n)
                            }(e, t)
                        }))),
                        stop() {
                            n.forEach((e => {
                                ! function(e) {
                                    e.values.forEach((e => e.stop()))
                                }(e)
                            }))
                        },
                        mount: () => (e = !0, () => {
                            e = !1, t.stop()
                        })
                    };
                return t
            }

            function d() {
                const e = (0, a.M)(o);
                return (0, s.E)(e.mount, []), e
            }
        },
        38332: (e, n, t) => {
            t.r(n), t.d(n, {
                default: () => rn
            });
            var a = t(57528),
                s = t(65043),
                r = t(49445),
                i = t(75030),
                A = t(59570),
                c = t(19927),
                o = t(28812),
                d = t(1529);
            const l = "IFT_landingSection__YOiIp",
                p = "IFT_landingBg__g4XCM",
                x = "IFT_landingCar__tobbA",
                h = "IFT_dirt__Zcw-A",
                f = "IFT_dirt2__l1KUe",
                m = "IFT_checkpointMotionWrapper__NKCqK",
                u = "IFT_checkpointContainer__UZo3O",
                g = "IFT_aboutUs__cQXzv",
                v = "IFT_aboutUsCont__uqik9",
                b = "IFT_resources__E779I",
                j = "IFT_resourcesContentWrapper__3znUN",
                w = "IFT_pastDrivers__lzAee",
                y = "IFT_partners__K1MaT",
                N = "IFT_mrcLogo__Cb0g1",
                C = "IFT_parallaxContainer__tzdhs",
                T = "IFT_scrollContainer__OZwMi",
                I = "IFT_stickyContainer__n-8SR",
                z = "IFT_trackMotionContainer__c6RZN",
                D = "IFT_track__m0ATU",
                X = "IFT_carContainer__ZeCga",
                P = "IFT_videoPlayer__JD2cT",
                B = "IFT_cont__VukT9",
                k = "IFT_wrapper__LWwRC",
                F = "IFT_rightPanel__fQwHJ",
                E = "IFT_customBoxWrapper__Ey8ij",
                O = "IFT_leftShutter__+vhDv",
                Q = "IFT_rightShutter__SHZVU",
                H = "IFT_customBox__EtgTb",
                U = "IFT_content__iHsI7",
                R = "IFT_contactsContainer__N1DY-",
                L = "IFT_contact__Lvn4N",
                S = "IFT_scheduleTriggerBtn__1VpWZ",
                _ = "IFT_modalOverlay__fktHH",
                M = "IFT_glassModal__XR8GJ",
                Y = "IFT_modalHeader__dRf3x",
                W = "IFT_closeBtn__JcRVp",
                G = "IFT_tableContainer__9HY+f",
                V = "IFT_scheduleTable__qRORW",
                Z = t.p + "static/media/caricon.0d40641f231cf42b9eac.png";
            var J = t(85921),
                q = t(79722),
                K = t(1045),
                $ = t(53183);
            const ee = {
                cardsContainer: "Cards_cardsContainer__smzjw",
                card: "Cards_card__Ll8hb",
                compiCard: "Cards_compiCard__NGSSF",
                chotuLeft: "Cards_chotuLeft__oQ4C2",
                chotuRight: "Cards_chotuRight__LvsL8",
                cardInfo: "Cards_cardInfo__hu1aS",
                name: "Cards_name__v8Ih7",
                image: "Cards_image__62egy",
                explore: "Cards_explore__1T+th",
                btn: "Cards_btn__7RBMZ",
                registered: "Cards_registered__oP3xu",
                closed: "Cards_closed__zlnPU",
                oiii: "Cards_oiii__pYwBx",
                prize: "Cards_prize__MSE1d",
                actions: "Cards_actions__g5bTg"
            };
            const ne = t.p + "static/media/iftCard.f862d8c68aa2cc1bcb02f8f1ac8c8cd2.svg";
            var te = t(70579);
            const ae = () => {
                const [e, n] = (0, s.useState)([]), [t, a] = (0, s.useState)(null), {
                    googleSignIn: r,
                    user: i
                } = (0, $.o)(), A = (0, K.Zp)(), c = null === i || void 0 === i ? void 0 : i.email;
                (0, s.useEffect)((() => {
                    (async () => {
                        try {
                            const e = (await q.A.get("https://techfest.org/api/ift/", {
                                headers: {
                                    "X-Email": c || ""
                                }
                            })).data.sort(((e, n) => e.ift_id - n.ift_id));
                            n(e)
                        } catch (e) {
                            console.error("Error fetching IFT data:", e)
                        }
                    })()
                }), [c]), (0, s.useEffect)((() => {
                    i && t && (A("".concat(t, "/register")), a(null))
                }), [i, t, A]);
                return (0, te.jsxs)("div", {
                    className: ee.Technorion,
                    children: [(0, te.jsx)("div", {
                        className: "blackGradient-to-bottom"
                    }), (0, te.jsx)("div", {
                        className: "technorion_cards",
                        children: (0, te.jsx)("div", {
                            className: "container",
                            style: {
                                maxWidth: "100%"
                            },
                            children: (0, te.jsx)("div", {
                                className: ee.cardsContainer,
                                children: e.map((e => (0, te.jsxs)("div", {
                                    className: ee.card,
                                    children: [(0, te.jsx)("img", {
                                        src: ne,
                                        alt: "",
                                        className: ee.compiCard
                                    }), (0, te.jsx)("img", {
                                        src: "data:image/png;base64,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",
                                        alt: "",
                                        className: ee.chotuLeft
                                    }), (0, te.jsx)("img", {
                                        src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPoAAAFFCAYAAADFB/ApAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAA+fSURBVHgB7d3JbxvnGcfxdxYORWqj9iVeGKtxnKCJnVwLND60Paf/QGsg5yIGWvRWOH9AC/dQ9OoWaE9F4UOvSZwCRXvowUV7KBDUim15lSyZkheJQ85M5xmJ0pAckkN5fYffD5DA4qLbT+87z/u+z6sUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAvjXNBAciy3HlD5QIFIKusjyXkx0smQQcy6oyh7IdzI1bw0ZsqMBWArCmHI/nlYcconZrxohcIOpAtEvIrQ7Yqn16o779oKABZUQpDflVC/n4Y8iH74NHcUgAyIQz5P8aK6tT33zNUreo1vcfUHciE3CXbVGe+e8pQYdjbEHRAe86F8Bn83LuzdTXsJK+kEXRAaxLy4LOTYXW9VOi8XE7QAW3thvzElK/mR/yunyTogJZyP5aQHyt56vTx3otnBB3Qz5kw2r97Y8xX5Qk/1RcIOqCXsqHsK1NFXy1Neam/ZCsAuoh2vc2Mq9JbpfQhF4zogDZyn8mut++8FY7pfR5II+iARmRra97uHvKq2/4+QQc0IvvXHaf/IyoEHdDI7LSt7t2vqX4RdEAjm1te09TccUzl1no/rxN0QCOtIS+Nm+rRY6/ptSQEHdDU4pytVtcOmksszOXUxLilNh7W2z5L0AENSahv3ak1/Tw3k1NfX9uh6g5kwdSEHY3adW830PGQP91O3BJLc0hAN5Z18KzeKeTyrL5UzofP8NHmV4IO6Mbbq71JmBfnHXV9xW0byacmrCjk8odAsNcd0JSTk5HdV5XN9uLb6IgVVeNlOU4QdEAbwfVen7AsIxrFl69X95/hBVN3IEOkULf2oNYUckHQgQyJF+riCDqgqXzCLrhHT5I7zhB0IEPyHU62EXRgABB0YAAQdGAAEHRgABB0QCP1dG3c2xB0QCOe33+/OEHQgQFA0IEBQNCBAUDQgQFA0IEBQNCBAUDQgQFA0IEMkfPoSQg6oBG5YNHzO1/BJI0ji4X2WBN0QCMS4sqm1/H99Y26KoSfab1xlaADGukW8gYJu3SBjYedoAOakltUpZ1U0lS9NewEHdCU9G2/e7+mTpTzbVN1IWGXrrCCoAMau3PPVRsPPXVyaSgx7I2OsAQd0FyvsAuCDmSAhN0NR+/SWPJCOkEHMkKCLlcyJSHogEY67XzrhaADGpEqeqdRuxuCDgwAgg5oRLa3Jm2Q6YWgAxq5seJGO96mJu2+vkfQAc3IUpo8p3daM2+Q0f/YG0508SJBBzS0ulZTo8PdS/CLc7noD8LRMOwEHdBUocezemXLU0+3fbW+4an+JvoAXht2jzV1OdQi/wlGdEBTjQMraRB0YAAQdEAbRkUdEkEHtOETdACdEXRgABB0QFPd+ru3IuiAprzenZ8jtsUWWEBbaZpQyBbYb79bIOiAropD6eLre0zdAS3NTttRT/e4utf+zO6Fr11fqQYEHdDMyLCp3Fr7FljPSy7OVV2foAM6sfOWMgxDVTbr/X1PAdCGXMNkdRi5pfCWNKq7bsCIDmRFaTx53HZypknQgQxYmMspQwVq42H7lH50xKTqDuhOKvDTk7b6+tpOW4FO+sCHj/Q+z+iAxmQkTwq5PK/LHwAp3N2971KMA3QkQZaQT4xbTSF3HFPlc4aaDMPvh4W5lTuujOgEHdDJ298qqCPTu22epQLfOpKPhmvs6+Fz+qMnXtT/vYGgAxq59s2OqqztBjupZ5x0fpXLHZxwVI8X5gg6oBHZ5tqtKaSsozc6v8ZRdQcGAEEHMk42zDB1BzJGltVmZ5zovPrjsGBXLFoGQQcyRDbILM476k64dr69HUShV4q97kCmSMVdbltdXatHy2/XV1xpJWUQdCBDpOoe7yXXOM1G0IEMefTEVwvzOVUYMqLdc0cWHQl7wDM6kCFyb7p0fX337WL0897uOQ61AFkjz+jyX94xos01stedqTuQUfEddAQdGAAEHRgAPKMDGpF18tJQ4+y5keo7G5U6QQd0IifTvEL6yxXF/GyO5pBA1t1fq/kEHRgABB0YAAQdyCDZ/ip3tDVQjAMy6J2ThWhn3PWb1ajqzogOZJDR8g+CDuij0viHTM0nJ+yOa+nSBnp9o7bfKJKgA9ow9oNePuqoN4/l1dFFJ/GTVddXjx77+z8TdEBDcu5cbO+k2zxDMQ7QkJw7l6uX5DhqJ9bBRS2M6IBOioWDyD7Z9rt+Nt5SiqADGpEiXDzsnYyPWcqtcR4d0NJ2OIr3OrUmN6rathG1kWog6IBG5O41y+wc9EI42pfGzbb71yjGARrJJ4zmu91ec9EzuR0W4KSXeyuCDmik7rcHfXTYUmsP6uppOK2P34neUBji7jVAK/WEQvv2jh9N2UfCkLsJVypPTdjcvQboTnbByX+drK3XaTwBZF34R4BLFoFBQNCBAUDQgQxyckbTxhqCDmjG87ufWAur7KpYtNTiXC5aYxdU3QHNxA+rdFLZrKt63Yw22OzsBFTdAd3ItLybx098dXJpKBzVzWgTjSDogEZcV3a/dY/tbncZT62uHex3J+iAZlYf1KPn8G7iR1QFQQc0I9NxmZ53O5dutWx5J+iARuSsuZDpuexx78Srq/2KuyDogEbsWHiDLqtslS0vnN4fDOsEHdDI0+0Ua2tKluCCaHo/O737LM86OqAp2+r+fmNpjWOqgMbiz+CdSNhztmEwdQcyLlxTZ2ccoJPZGWe/XZSslffqCNtA0AGNrK65+/eeS6fXqS4XLcYRdEAz8b5wd+/XVGnM6hl2gg5oTrbESti7FecIOpAB6w+9KOydEHQgA2SDTDcEHRgAbJgBMkYOvsiZ9e29nXE7Oz4jOpA1xaHdkMuuuMm9c+sEHciYylY9Wms/ftRRaw9q0WtM3YEMkmOq2zuBqoZr7nLLMiM6oA2jog6JoAPasAg6MChK41a/XyHogE6mJnPR/vZ+UYwDNCI3sNhFv+/vMaIDGum11bUTgg4MAIIODACCDmTQ6LAV3b/WQNABjUjVvVf3V2kv9fhJc/93gg5o5EGPBhONkFdj7aYmJ2yLoAMaqdaCtgsUhYzyU5PtIS8UTGXbinbPgG6Spu4yyt9YqbaFXM6lr67VA4IOaC5puh4LefQzQQcyoFvIwxkAVzIBWSPT+FjI1eJcjqADWSLBjl/wINcmr9xxKcYBWdJakW/sjSfoQIZ5e/tmCDqQYY0RnqADGdZYcyfogGa6nUmPF+LiCDqgGWnjvDCX6+s7BB3QjBw/ffzEj5bO0qJnHKAhCbvnmdHI3mm6HseIDmjq6Xb6JpEEHdDY6oN6mo9xeg3QWcqusAQd0MnoiKWKhf5jS9ABjUgR7jBhJ+iAHsozw7VLc6OBur9Wi+4/F45jpPoyy2vAa88+e2rGvzQ34pUbr/TqBNv2GxSA19ZY3rz41rR3fsRJLrpFa+jDvX8PQQdeT+UPyrnLxaB+xjbbQ151U1Xb9/GMDrxmCjnz/PsLxtWZvHdmbqr/u9CTMKIDr4/S0mzu4nS+fm7IDvZHbenyuv6weWOMvZd/ec+tHYzunZ7dGdGB14J9dmnSvHr6SBCFvKHq+lFlXZbU4iTQjhPG11BNd6xNTVht1zEJgg68YpMF8/zpee/KkXG/nPS+bHMtDDWP1BLy0rip1jcORno5zeb7B8/v8vPm1m7omboDr075eMm4dGQ8OJtUcGuQba5ebJCWkO/s+PstncXsdC4ayRsHXWRKL6GXn02DoAOvxKhjfTw/GlxaHPNLqk8yPb97v7b/c2nMbgu5EYb7QWy0J+jAy1WaGTYvnJj0z8efxXvptgPOcZSqbO2GXELfGnJB0IGX50y5ZF4+fdwoN4KZhjSX6Bb07di59ELBaBrtGwg68BJIwa08EVwYzfsly0ofOxmhF+ed6N9rYVGuV7OJTt1mCDrwYoVTdevyyWm/a8Gtk0fhs7eEV5bZOoU8WmZ70v0PAEEHXpDSkDo7P2o2HUbpl1Tc//Pfp+pZEXTgBZDDKEtTwfkRJ/2z+ItE0IHnq3xiwry8MBacOcxU/TB6nUkPp/Zcmww8L3IY5QfvO1ePlvyXFvIUNopD6meM6MCzKy2OmhePloJzk8VA3X2kXgvhevoX4d+bTy7/y79B0IFn0uj+krxP/RXxTVP96so19fPGCwQdOCRZGz867l0sFQ6m6Untl+VAityXlpacTEvZxjnpu9/kDPWjz6+pv8VfJ+jQnH3lozfrx9J+emoip8ZHTbV8s9r23uJ8TtlhyG7edvdfO3Es3/ZZacw4XLCM26v1N1ufxb2WE6JHFh01N5NTd+65iTvWWlW2vGgve8qLGeIC01CX3nhj+Kd/+mel0vomQYfWDGWcVX0JlB8kj5bycq1+8J7sSrt9z236jGxOKRbNqBOr3Ucp27bTNXOUkXxzy09sNtFJOE3fsC31iy/+p357ZbmS/BkFIJFlNfdmk5CPjphNx0N7uXXHjc6Mr9x2U39HdsHJbakS9l6k4LYwb30oIe/2OUZ0IKXW46FpPd1pns8XCqaytro/h0vYhTSP6DCN9y1TffrlNfWbr5Z3VC+M6EBKrnvIApnZPG2Xwynlo07P3uwS9sY0Pi58DJCC20cScpUSQQeeIyuhaWtra2YJ8PUVNzp+2kvLND4IixIX791xP/h8ubmq3gtTd+A5KhQk6c1TbSNh4JZpuzwGSNhlat5rGh/+jo0jC86nf/y7+wd1CIzowHNSGj9oxhgnU/6k/egSbgm5LMF1m8ZLwa1W9T88bMgFQQeeA5lay3nxymZ74UzaMS/MOR3DLpV5CXvC+1Jw+8lXy+p7X36jbqhnQNCBZ7BUzqt3ThaidXLX7XwktUuYo7DfC6fx771TjH7X3pXIy/0W3Loh6MAhSWhlui7B7NXiScK8fL0ajexScZfvxclzuHwm/F3B/FzuYhjyD/stuHVDMQ44JHn2lpHaCVO5vZ2uwcTjcBpfPpZXIyPt0/ybt9yNpROFc5euVP+injOCDuzJO+b+RpW0ZCtsP7Z3/OiZvbVoJwW3zUr9k1/++dEzPYt3QtCBl0im+F9fa9rJtr/DTb1ABB3YUz/k0dBnsBwG8IdfXFP/Vi8YQYfWwhr278P/pT6m+nQnkPNr0Rdb3brr7p4y23tvvVJv+lzrz88i/DV/DcP367Dgtqlegv8DTOkX6fyl8wIAAAAASUVORK5CYII=",
                                        alt: "",
                                        className: ee.chotuRight
                                    }), (0, te.jsxs)("div", {
                                        className: ee.cardInfo,
                                        children: [(0, te.jsx)("p", {
                                            className: ee.name,
                                            children: e.category
                                        }), (0, te.jsx)("img", {
                                            src: "https://techfest.org".concat(e.img),
                                            alt: "",
                                            className: ee.image
                                        })]
                                    }), (0, te.jsxs)("div", {
                                        className: ee.actions,
                                        children: [null === i ? (0, te.jsx)("div", {
                                            className: ee.btn,
                                            children: (0, te.jsx)("button", {
                                                onClick: () => (async e => {
                                                    try {
                                                        a(e), await r()
                                                    } catch (n) {
                                                        console.log(n)
                                                    }
                                                })(e.category),
                                                className: ee.btn,
                                                children: "Register"
                                            })
                                        }) : e.is_registered ? (0, te.jsx)("div", {
                                            className: ee.registered,
                                            children: "Registered"
                                        }) : e.closed ? (0, te.jsx)("div", {
                                            className: ee.closed,
                                            children: "Closed"
                                        }) : (0, te.jsx)("div", {
                                            className: ee.btn,
                                            children: (0, te.jsx)(K.N_, {
                                                to: "".concat(e.category, "/register"),
                                                children: "Register"
                                            })
                                        }), (0, te.jsx)("div", {
                                            className: ee.explore,
                                            children: e.statement && (0, te.jsx)("a", {
                                                className: ee.psExplore,
                                                href: "https://techfest.org".concat(e.statement),
                                                target: "_blank",
                                                rel: "noreferrer",
                                                children: "Explore"
                                            })
                                        })]
                                    })]
                                }, e.ift_id)))
                            })
                        })
                    })]
                })
            };
            const se = t.p + "static/media/leftShutter.e2b17e7128fa682e6f2270d3f9b16156.svg";
            const re = t.p + "static/media/rightShutter.6464572ef5143412ce72c71435f22ee9.svg",
                ie = t.p + "static/media/bgImage.d03d82660da79035b984.png",
                Ae = t.p + "static/media/landingCar2.bd5f5b167e8a0b8a2841.png",
                ce = t.p + "static/media/dirt.1f06295c836d12600acc.png",
                oe = t.p + "static/media/driver1.5a05659800bda267c1b4.png",
                de = t.p + "static/media/driver2.65b173d98e67d04f68b8.png",
                le = t.p + "static/media/driver3.37fa2f8a11884c84b934.png",
                pe = t.p + "static/media/driver4.852055df5884377bc3d8.png",
                xe = t.p + "static/media/mrcLogo.5166ea393981b046fd56.png";
            const he = t.p + "static/media/bottomRightCorner.9fcb67a8fa283376e25da89569bb3874.svg";
            const fe = t.p + "static/media/topLeftCorner.083e3b594667aee56e0d3acd5723f61c.svg";
            var me, ue, ge, ve, be;
            const je = "polygon(300px 0%, calc(100% - 0px) 0%, 100% 0px, 100% calc(100% - 15px), calc(100% - 200px) 100%, 00px 100%, 0% calc(100% - 0px), 0% 15px)",
                we = "polygon(300px 0%, calc(100% - 0px) 0%, 100% 0px, 100% calc(100% - 15px), calc(100% - 200px) 100%, 00px 100%, 0% calc(100% - 0px), 0% 15px)",
                ye = 1.7,
                Ne = [0, .29, .43, .68, 1],
                Ce = {
                    hidden: {
                        opacity: 0,
                        scaleX: 0,
                        y: 50,
                        clipPath: je
                    },
                    visible: {
                        opacity: [0, 1, 1, 1, 1],
                        scaleX: [0, 0, .1, .1, 1],
                        clipPath: [je, je, je, je, "polygon(17.5px 0%, calc(100% - 15px) 0%, 100% 15px, 100% calc(100% - 15px), calc(100% - 15px) 100%, 15px 100%, 0% calc(100% - 15px), 0% 17.5px)"],
                        y: [50, 0, 0, 0, 0],
                        transition: {
                            duration: ye,
                            times: Ne,
                            ease: "easeInOut"
                        }
                    }
                },
                Te = {
                    hidden: {
                        opacity: 0,
                        scaleX: 0,
                        y: 50,
                        clipPath: we
                    },
                    visible: {
                        opacity: [0, 1, 1, 1, 1],
                        scaleX: [0, 0, .1, .1, 1],
                        clipPath: [we, we, we, we, "polygon(8px 0%, calc(100% - 8px) 0%, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0% calc(100% - 8px), 0% 8px)"],
                        y: [50, 0, 0, 0, 0],
                        transition: {
                            duration: ye,
                            times: Ne,
                            ease: "easeInOut"
                        }
                    }
                },
                Ie = {
                    hidden: {
                        opacity: 0
                    },
                    visible: {
                        opacity: [0, 0, 0, 0, 1],
                        transition: {
                            duration: ye,
                            times: Ne,
                            ease: "easeIn"
                        }
                    }
                },
                ze = {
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
                            duration: ye,
                            times: Ne,
                            ease: "easeInOut"
                        }
                    }
                },
                De = {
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
                            duration: ye,
                            times: Ne,
                            ease: "easeInOut"
                        }
                    }
                },
                Xe = e => {
                    let {
                        text: n,
                        onClick: t
                    } = e;
                    const [a, r] = (0, s.useState)(window.innerWidth <= 480);
                    return (0, s.useEffect)((() => {
                        const e = () => {
                            r(window.innerWidth <= 480)
                        };
                        return window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
                    }), []), (0, te.jsx)(te.Fragment, {
                        children: a ? (0, te.jsxs)(Pe, {
                            initial: "hidden",
                            whileInView: "visible",
                            viewport: {
                                once: !0,
                                margin: "0px 0px -100px 0px"
                            },
                            onClick: t,
                            children: [(0, te.jsx)(Fe, {
                                variants: Te
                            }), (0, te.jsx)(Be, {
                                src: fe,
                                variants: ze
                            }), (0, te.jsx)(ke, {
                                src: he,
                                variants: De
                            }), (0, te.jsx)(Ee, {
                                variants: Ie,
                                children: n
                            })]
                        }) : (0, te.jsxs)(Pe, {
                            initial: "hidden",
                            whileInView: "visible",
                            viewport: {
                                once: !0,
                                margin: "0px 0px -100px 0px"
                            },
                            onClick: t,
                            children: [(0, te.jsx)(Fe, {
                                variants: Ce
                            }), (0, te.jsx)(Be, {
                                src: fe,
                                variants: ze
                            }), (0, te.jsx)(ke, {
                                src: he,
                                variants: De
                            }), (0, te.jsx)(Ee, {
                                variants: Ie,
                                children: n
                            })]
                        })
                    })
                },
                Pe = (0, d.Ay)(i.P.button)(me || (me = (0, a.A)(["\n  transform-origin: center;\n  position: absolute;\n  top: 70vh;\n  left: 8vw;\n\n  display: flex;\n  justify-content: center;\n  align-items: center;\n\n  z-index: 30;\n\n  padding: 0px 45px;\n  background-color: #09090901;\n  // backdrop-filter: blur(2px);\n  // filter: drop-shadow(0px 4px 20px #1F26871a);\n  // box-shadow: inset 0 0 16px 0 #ffffff26;\n\n  border: none;\n  cursor: pointer;\n  outline: none;\n  // clip-path: polygon(17.5px 0%, calc(100% - 15px) 0%, 100% 15px, 100% calc(100% - 15px), calc(100% - 15px) 100%, 15px 100%, 0% calc(100% - 15px), 0% 16.5px);\n\n  &:hover {\n\n  }\n\n  @media (max-width: 1024px) {\n    top: 70vh;\n  }\n\n  @media (max-width: 480px) {\n    padding: 0px 40px;\n    top: 30vh;\n    // clip-path: polygon(17.5px 0%, calc(100% - 15px) 0%, 100% 15px, 100% calc(100% - 15px), calc(100% - 15px) 100%, 15px 100%, 0% calc(100% - 15px), 0% 16.5px);\n    width: 50%;\n    height: auto;\n  }\n"]))),
                Be = (0, d.Ay)(i.P.img)(ue || (ue = (0, a.A)(["\n  position: absolute;\n  top: 0;\n  left: 0;\n  filter: drop-shadow(0px 0px 4px #fff);\n  translate: -4px -4px;\n\n  @media (max-width: 480px) {\n    width: 11%;\n    translate: -1.5px -1.5px;\n  }\n\n\n  // &::before {\n  //   content: '';\n  //   position: absolute;\n  //   top: 0;\n  //   left: 0;\n  //   width: 25px;\n  //   height: 45px;\n  //   border-top: 3px solid white;\n  //   border-left: 3px solid white;\n  //   background: linear-gradient(135deg, transparent 0%, transparent 10%, white 10%, white 20%, transparent 20%, transparent 100%);\n  // }\n"]))),
                ke = (0, d.Ay)(i.P.img)(ge || (ge = (0, a.A)(["\n  position: absolute;\n  bottom: 0;\n  right: 0;\n  filter: drop-shadow(0px 0px 4px #fff);\n  translate: 4px 4px;\n\n  @media (max-width: 480px) {\n    width: 11%;\n    translate: 1.5px 1.5px;\n  }\n\n\n  // &::after {\n  //   content: '';\n  //   position: absolute;\n  //   bottom: 0;\n  //   right: 0;\n  //   width: 25px;\n  //   height: 45px;\n  //   border-bottom: 3px solid white;\n  //   border-right: 3px solid white;\n  //   background: linear-gradient(135deg, transparent 0%, transparent 80%, white 80%, white 90%, transparent 90%, transparent 100%);\n  // }\n"]))),
                Fe = (0, d.Ay)(i.P.div)(ve || (ve = (0, a.A)(["\n  position: absolute;\n  width: 100%;\n  height: 100%;\n\n  backdrop-filter: blur(2px);\n  background-color: #ffb73b14;\n  filter: drop-shadow(0px 4px 20px #6c4d001a); /* soft red glow */\n  box-shadow: inset 0 0 16px 0 #ffe68026;\n  z-index: -1;\n  // clip-path: polygon(17.5px 0%, calc(100% - 15px) 0%, 100% 15px, 100% calc(100% - 15px), calc(100% - 15px) 100%, 15px 100%, 0% calc(100% - 15px), 0% 17.5px);\n"]))),
                Ee = (0, d.Ay)(i.P.h1)(be || (be = (0, a.A)(["\n  position: relative;\n  font-size: 40px;\n  font-weight: 700;\n  color: #fff;\n  pointer-events: none;\n\n  @media (max-width: 768px) {\n    font-size: 24px;\n  }\n\n  @media (max-width: 480px) {\n    font-size: 10px;\n  }\n"])));
            var Oe, Qe, He, Ue, Re, Le, Se, _e, Me;
            const Ye = e => {
                    let {
                        title: n,
                        children: t,
                        pathD: a,
                        offsetDistancePercent: s,
                        scrollYProgress: A,
                        visibleRange: c
                    } = e;
                    const o = c[0] - .05,
                        d = c[0],
                        l = c[1],
                        p = c[1] + .05,
                        x = (0, r.G)(A, [o, d, l, p], [0, 1, 1, 0]),
                        h = (0, r.G)(A, [o, d, l, p], ["none", "auto", "auto", "none"]),
                        f = (0, r.G)(A, [o, d, l, p], [200, 0, 0, -200]),
                        b = (0, r.G)(A, [o, d, l, p], ["blur(2px)", "blur(10)px)", "blur(10)px)", "blur(8px)"]);
                    return (0, te.jsx)(i.P.div, {
                        className: m,
                        style: {
                            opacity: x,
                            x: f,
                            backdropFilter: b,
                            pointerEvents: h
                        },
                        children: (0, te.jsxs)("div", {
                            className: "".concat(u, " ").concat(g),
                            children: [(0, te.jsx)(J.A, {
                                text: n
                            }), (0, te.jsxs)("div", {
                                className: v,
                                children: [(0, te.jsx)("iframe", {
                                    className: P,
                                    width: "560",
                                    height: "315",
                                    src: "https://www.youtube.com/embed/9PSkHe2sDm4?si=gSzMWPWgoMaS1bl9",
                                    title: "YouTube video player",
                                    frameborder: "0",
                                    allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
                                    referrerpolicy: "strict-origin-when-cross-origin",
                                    allowfullscreen: !0
                                }), (0, te.jsx)("div", {
                                    className: B,
                                    children: (0, te.jsx)("div", {
                                        className: k,
                                        children: (0, te.jsx)("div", {
                                            className: F,
                                            children: (0, te.jsxs)("div", {
                                                className: "".concat(E),
                                                children: [(0, te.jsx)("img", {
                                                    src: se,
                                                    className: O,
                                                    alt: ""
                                                }), (0, te.jsx)("img", {
                                                    src: re,
                                                    className: Q,
                                                    alt: ""
                                                }), (0, te.jsx)("div", {
                                                    className: H,
                                                    children: (0, te.jsx)("div", {
                                                        className: U,
                                                        children: "Started a decade back as Full Throttle, a national level RC nitro buggy racing event. In 2018, took off to the international level with grand success. Brace yourself as raging nitro buggies battle to dominate the full throttle circuit in India\u2019s largest RC nitro buggy racing event at IIT Bombay during Techfest."
                                                    })
                                                })]
                                            })
                                        })
                                    })
                                })]
                            })]
                        })
                    })
                },
                We = e => {
                    let {
                        ref: n,
                        title: t,
                        children: a,
                        pathD: s,
                        offsetDistancePercent: A,
                        scrollYProgress: c,
                        visibleRange: o
                    } = e;
                    const d = o[0] - .05,
                        l = o[0],
                        p = o[1],
                        x = o[1] + .05,
                        h = (0, r.G)(c, [d, l, p, x], ["none", "auto", "auto", "none"]),
                        f = (0, r.G)(c, [d, l, p, x], [0, 1, 1, 0]),
                        g = (0, r.G)(c, [d - .06, d, l, p, x, x + .06], [400, 200, 0, 0, -200, -400]),
                        v = (0, r.G)(c, [d, l, p, x], ["blur(8px)", "blur(12px)", "blur(12px)", "blur(2px)"]);
                    return (0, te.jsx)(i.P.div, {
                        ref: n,
                        className: m,
                        style: {
                            opacity: f,
                            x: g,
                            backdropFilter: v,
                            pointerEvents: h
                        },
                        children: (0, te.jsxs)("div", {
                            className: "".concat(u, " ").concat(b),
                            children: [(0, te.jsx)(J.A, {
                                text: t
                            }), (0, te.jsx)("div", {
                                className: j,
                                children: (0, te.jsx)(ae, {})
                            })]
                        })
                    })
                },
                Ge = e => {
                    let {
                        title: n,
                        children: t,
                        pathD: a,
                        offsetDistancePercent: A,
                        scrollYProgress: c,
                        visibleRange: o,
                        isMobileView: d
                    } = e;
                    const l = o[0] - .05,
                        p = o[0],
                        x = o[1],
                        h = o[1] + .05,
                        f = [{
                            id: 1,
                            name: "RAYAN MEDJOUBI",
                            country: "FRANCE",
                            rank: "World rank 38",
                            url: oe
                        }, {
                            id: 2,
                            name: "ROBERT BATLLE SANCHEZ",
                            country: "FRANCE",
                            rank: "World rank 9",
                            url: de
                        }, {
                            id: 3,
                            name: "MORITZ LAUTENBACH",
                            country: "GERMANY",
                            rank: "",
                            url: le
                        }, {
                            id: 4,
                            name: "PATRIK JUNIOR AUVINET",
                            country: "FRANCE",
                            rank: "FORMER FRENCH CHAMPION IN 1:6 CATEGORY",
                            url: pe
                        }],
                        [g, v] = (0, s.useState)(0),
                        b = (0, r.G)(c, [l, p, x, h], ["none", "auto", "auto", "none"]),
                        j = (0, r.G)(c, [l, p, x, h], [0, 1, 1, 0]),
                        y = (0, r.G)(c, [l - .06, l, p, x, h, h + .06], [400, 200, 0, 0, -200, -400]),
                        N = (0, r.G)(c, [l, p, x, h], ["blur(0px)", "blur(10)px)", "blur(10)px)", "blur(2px)"]);
                    return (0, te.jsx)(i.P.div, {
                        className: m,
                        style: {
                            opacity: j,
                            x: y,
                            backdropFilter: N,
                            pointerEvents: b
                        },
                        children: (0, te.jsxs)("div", {
                            className: "".concat(u, " ").concat(w),
                            children: [(0, te.jsx)(J.A, {
                                text: n
                            }), (0, te.jsx)($e, {
                                children: (0, te.jsxs)(en, {
                                    children: [f.map(((e, n) => {
                                        const t = (e => {
                                                const n = f.length;
                                                let t = e - g;
                                                return Math.abs(t) > n / 2 && (t > 0 ? t -= n : t += n), t
                                            })(n),
                                            a = 0 === t,
                                            s = 1 === Math.abs(t),
                                            r = {
                                                transform: "translateX(".concat(t * (d ? 35 : 75), "%) scale(").concat(a ? 1 : .75, ")"),
                                                opacity: a ? 1 : s ? .4 : 0,
                                                zIndex: f.length - Math.abs(t),
                                                transition: "transform 0.5s ease, opacity 0.5s ease, z-index 0.5s ease"
                                            };
                                        return (0, te.jsxs)(nn, {
                                            style: r,
                                            children: [(0, te.jsx)(tn, {
                                                src: e.url,
                                                alt: "carousel-item-".concat(e.id)
                                            }), (0, te.jsxs)(an, {
                                                children: [(0, te.jsx)("h1", {
                                                    children: e.name
                                                }), (0, te.jsx)("h1", {
                                                    children: e.country
                                                }), (0, te.jsx)("h1", {
                                                    children: e.rank
                                                })]
                                            })]
                                        }, e.id)
                                    })), (0, te.jsx)(sn, {
                                        direction: "left",
                                        onClick: () => {
                                            v((e => 0 === e ? f.length - 1 : e - 1))
                                        },
                                        "aria-label": "Previous image",
                                        children: (0, te.jsx)("svg", {
                                            xmlns: "http://www.w3.org/2000/svg",
                                            fill: "none",
                                            viewBox: "0 0 24 24",
                                            stroke: "currentColor",
                                            children: (0, te.jsx)("path", {
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                strokeWidth: 2,
                                                d: "M15 19l-7-7 7-7"
                                            })
                                        })
                                    }), (0, te.jsx)(sn, {
                                        direction: "right",
                                        onClick: () => {
                                            v((e => e === f.length - 1 ? 0 : e + 1))
                                        },
                                        "aria-label": "Next image",
                                        children: (0, te.jsx)("svg", {
                                            xmlns: "http://www.w3.org/2000/svg",
                                            fill: "none",
                                            viewBox: "0 0 24 24",
                                            stroke: "currentColor",
                                            children: (0, te.jsx)("path", {
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                strokeWidth: 2,
                                                d: "M9 5l7 7-7 7"
                                            })
                                        })
                                    })]
                                })
                            })]
                        })
                    })
                },
                Ve = e => {
                    let {
                        title: n,
                        children: t,
                        pathD: a,
                        offsetDistancePercent: s,
                        scrollYProgress: A,
                        visibleRange: c
                    } = e;
                    const o = c[0] - .1,
                        d = c[0],
                        l = c[1],
                        p = c[1] + .1,
                        x = (0, r.G)(A, [o, d, l, p], ["none", "auto", "auto", "none"]),
                        h = (0, r.G)(A, [o, d, l, p], [0, 1, 1, 0]),
                        f = (0, r.G)(A, [o, d, l, p], [400, 0, 0, -400]),
                        g = (0, r.G)(A, [o, d, l, p], ["blur(8px)", "blur(12px)", "blur(12px)", "blur(2px)"]);
                    return (0, te.jsx)(i.P.div, {
                        className: m,
                        style: {
                            opacity: h,
                            x: f,
                            backdropFilter: g,
                            pointerEvents: x
                        },
                        children: (0, te.jsxs)("div", {
                            className: "".concat(u, " ").concat(y),
                            children: [(0, te.jsx)(J.A, {
                                text: n
                            }), (0, te.jsx)("div", {
                                children: (0, te.jsx)("a", {
                                    href: "https://mrchobbies.in/",
                                    target: "_blank",
                                    children: (0, te.jsx)("img", {
                                        src: xe,
                                        alt: "MRC logo",
                                        className: N
                                    })
                                })
                            }), (0, te.jsx)("div", {
                                className: R,
                                children: (0, te.jsxs)("div", {
                                    className: L,
                                    children: [(0, te.jsxs)("span", {
                                        children: ["Ganesh Chandan", (0, te.jsx)("br", {}), (0, te.jsx)("a", {
                                            href: "tel:+917385241409",
                                            children: "+91 7385241409"
                                        }), "ganesh@techfest.org"]
                                    }), (0, te.jsxs)("span", {
                                        children: ["Vaibhav Avhad", (0, te.jsx)("br", {}), (0, te.jsx)("a", {
                                            href: "tel:+919373189754",
                                            children: "+91 9373189754"
                                        }), "vaibhav@techfest.org"]
                                    })]
                                })
                            })]
                        })
                    })
                },
                Ze = e => {
                    let {
                        isOpen: n,
                        onClose: t
                    } = e;
                    return (0, te.jsx)(A.N, {
                        children: n && (0, te.jsx)(i.P.div, {
                            className: _,
                            initial: {
                                opacity: 0
                            },
                            animate: {
                                opacity: 1
                            },
                            exit: {
                                opacity: 0
                            },
                            onClick: t,
                            children: (0, te.jsxs)(i.P.div, {
                                className: M,
                                initial: {
                                    scale: .8,
                                    opacity: 0,
                                    y: 50
                                },
                                animate: {
                                    scale: 1,
                                    opacity: 1,
                                    y: 0
                                },
                                exit: {
                                    scale: .8,
                                    opacity: 0,
                                    y: 50
                                },
                                onClick: e => e.stopPropagation(),
                                children: [(0, te.jsxs)("div", {
                                    className: Y,
                                    children: [(0, te.jsx)("h1", {
                                        children: "Schedule"
                                    }), (0, te.jsx)("button", {
                                        className: W,
                                        onClick: t,
                                        children: "\xd7"
                                    })]
                                }), (0, te.jsx)("div", {
                                    className: G,
                                    children: (0, te.jsxs)("table", {
                                        className: V,
                                        children: [(0, te.jsxs)("tr", {
                                            children: [(0, te.jsx)("td", {
                                                children: "Day"
                                            }), (0, te.jsx)("td", {
                                                children: "Date"
                                            }), (0, te.jsx)("td", {
                                                children: "Activity"
                                            })]
                                        }), (0, te.jsxs)("tbody", {
                                            children: [(0, te.jsxs)("tr", {
                                                children: [(0, te.jsx)("td", {
                                                    children: "Day 0"
                                                }), (0, te.jsx)("td", {
                                                    children: "21st Dec 2025"
                                                }), (0, te.jsx)("td", {
                                                    children: "Practice for everyone"
                                                })]
                                            }), (0, te.jsxs)("tr", {
                                                children: [(0, te.jsx)("td", {
                                                    rowSpan: "4",
                                                    children: "Day 1"
                                                }), (0, te.jsx)("td", {
                                                    rowSpan: "4",
                                                    children: "22nd Dec 2025"
                                                }), (0, te.jsx)("td", {
                                                    children: "1:12 Electric Qualifiers"
                                                })]
                                            }), (0, te.jsx)("tr", {
                                                children: (0, te.jsx)("td", {
                                                    children: "Break"
                                                })
                                            }), (0, te.jsx)("tr", {
                                                children: (0, te.jsx)("td", {
                                                    children: "Electric 1:8 Qualifiers"
                                                })
                                            }), (0, te.jsx)("tr", {
                                                children: (0, te.jsx)("td", {
                                                    children: "1:12 Electric Semifinals"
                                                })
                                            }), (0, te.jsxs)("tr", {
                                                children: [(0, te.jsx)("td", {
                                                    rowSpan: "5",
                                                    children: "Day 2"
                                                }), (0, te.jsx)("td", {
                                                    rowSpan: "5",
                                                    children: "23rd Dec 2025"
                                                }), (0, te.jsx)("td", {
                                                    children: "1:8 Nitro Qualifiers"
                                                })]
                                            }), (0, te.jsx)("tr", {
                                                children: (0, te.jsx)("td", {
                                                    children: "Break"
                                                })
                                            }), (0, te.jsx)("tr", {
                                                children: (0, te.jsx)("td", {
                                                    children: "1:8 Electric Semifinals"
                                                })
                                            }), (0, te.jsx)("tr", {
                                                children: (0, te.jsx)("td", {
                                                    children: "1:8 Nitro Finals"
                                                })
                                            }), (0, te.jsx)("tr", {
                                                children: (0, te.jsx)("td", {
                                                    children: "Awards"
                                                })
                                            }), (0, te.jsxs)("tr", {
                                                children: [(0, te.jsx)("td", {
                                                    rowSpan: "2",
                                                    children: "Day 3"
                                                }), (0, te.jsx)("td", {
                                                    rowSpan: "2",
                                                    children: "24th Dec 2025"
                                                }), (0, te.jsx)("td", {
                                                    children: "1:12 Electric Finals"
                                                })]
                                            }), (0, te.jsx)("tr", {
                                                children: (0, te.jsx)("td", {
                                                    children: "1:8 Electric Finals"
                                                })
                                            })]
                                        })]
                                    })
                                })]
                            })
                        })
                    })
                },
                Je = d.I4.div(Oe || (Oe = (0, a.A)([""]))),
                qe = d.I4.h1(Qe || (Qe = (0, a.A)(["\n    margin: 0;\n    position: absolute;\n    z-index: 100;\n    color: white;\n    top: 50vh;\n    left: 8vw;\n    font-size: 62px;\n    text-shadow: 0 0 10px #fffffffe;\n\n    @media (max-width: 1024px) {\n        left: 12vw;\n        font-size: 40px;\n    }\n\n    @media (max-width: 480px) {\n        top: 20vh;\n        font-size: 20px;\n    }\n"]))),
                Ke = d.I4.img(He || (He = (0, a.A)(["\n    width: 100%;\n    height: 100%;\n"]))),
                $e = d.I4.div(Ue || (Ue = (0, a.A)(["\n    width: 100%;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    margin-bottom: 2rem;\n"]))),
                en = d.I4.div(Re || (Re = (0, a.A)(["\n    position: relative;\n    width: 100%;\n    height: 450px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n\n    @media (max-width: 768px) {\n        height: 300px;\n    }\n"]))),
                nn = d.I4.div(Le || (Le = (0, a.A)(["\n    position: absolute;\n    width: 30%;\n    height: 100%;\n    border-radius: 16px;\n    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2), 0 6px 6px rgba(0, 0, 0, 0.25);\n    overflow: hidden;\n\n    @media (max-width: 1024px) and (min-width: 786px) {\n        height: 70%;\n        top: 0;\n    }\n\n    @media (max-width: 768px) {\n        width: 75%;\n    }\n"]))),
                tn = d.I4.img(Se || (Se = (0, a.A)(["\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n"]))),
                an = d.I4.div(_e || (_e = (0, a.A)(["\n    display: flex;\n    flex-direction: column;\n    gap: 0;\n    align-items: center;\n    position: absolute;\n    bottom: 0;\n    width: 100%;\n    height: 200px;\n    margin: 0;\n    background-image: linear-gradient(\n        to top,\n        rgba(29, 22, 2, 1),\n        rgba(255, 0, 0, 0)\n    );\n\n    h1 {\n        margin: 4px;\n        translate: 0 7rem;\n        font-size: 18px;\n\n        @media (max-width: 1024px) {\n            font-size: 15px;\n            translate: 0 7rem;\n        }\n\n        @media (max-width: 480px) {\n            font-size: 12px;\n            translate: 0 8rem;\n        }\n    }\n"]))),
                sn = d.I4.button(Me || (Me = (0, a.A)(["\n    position: absolute;\n    top: 50%;\n    transform: translateY(-50%);\n    z-index: 30;\n    padding: 0.75rem;\n    border-radius: 50%;\n    background-color: rgba(0, 0, 0, 0.4);\n    backdrop-filter: blur(4px);\n    color: white;\n    border: none;\n    cursor: pointer;\n    transition: all 0.3s ease;\n\n    &:hover {\n        background-color: rgba(0, 0, 0, 0.6);\n    }\n\n    svg {\n        width: 1.5rem;\n        height: 1.5rem;\n    }\n\n    ", "\n\n    @media (max-width: 1024px) and (min-width: 786px) {\n        translate: 0 -5rem;\n    }\n"])), (e => {
                    let {
                        direction: n
                    } = e;
                    return "left" === n ? "\n    left: 1rem;\n    @media (min-width: 1024px) {\n      transform: translateX(350%);\n      left: -3rem;\n    }\n  " : "\n    right: 1rem;\n    @media (min-width: 1024px) {\n      transform: translateX(-350%);\n      right: -3rem;\n    }\n  "
                })),
                rn = () => {
                    const e = (0, c.E)(),
                        [n, t] = (0, s.useState)(window.innerWidth <= 768),
                        [a, A] = (0, s.useState)(!0),
                        [d, m] = (0, s.useState)(!1),
                        u = (0, s.useRef)(null);
                    (0, s.useEffect)((() => {
                        const e = () => {
                            t(window.innerWidth <= 768)
                        };
                        return window.addEventListener("resize", e), () => {
                            window.removeEventListener("resize", e)
                        }
                    }), []);
                    (0, s.useEffect)((() => {
                        const n = .7,
                            t = ["-120vw", "-65vw", "-10vw", "0"],
                            a = ["80vh", "40vh", "-30vh", "0"],
                            s = ["-10vw", "-5vw", "0"],
                            r = .2,
                            i = [0, .42, .84, 1],
                            c = [0, .7, 1];
                        (async () => {
                            A(!0), await e.start({
                                x: t,
                                y: a,
                                z: s,
                                scaleX: [2, .9, .8],
                                scaleY: [2, 1.1, .8],
                                transition: {
                                    x: {
                                        duration: n,
                                        ease: "linear",
                                        times: i,
                                        delay: r
                                    },
                                    y: {
                                        duration: n,
                                        ease: ["easeOut", "easeInOut", "easeIn"],
                                        times: i,
                                        delay: r
                                    },
                                    z: {
                                        duration: n,
                                        ease: "linear",
                                        times: i,
                                        delay: r
                                    },
                                    scaleX: {
                                        duration: n,
                                        ease: "easeInOut",
                                        times: c,
                                        delay: r
                                    },
                                    scaleY: {
                                        duration: n,
                                        ease: "easeInOut",
                                        times: c,
                                        delay: r
                                    }
                                }
                            }), A(!1)
                        })()
                    }), [e]), (0, s.useEffect)((() => (document.body.style.overflow = a ? "hidden" : "auto", () => {
                        document.body.style.overflow = "auto"
                    })), [a]);
                    const g = (0, s.useRef)(null),
                        v = (0, s.useRef)(null),
                        {
                            scrollYProgress: b
                        } = (0, o.L)({
                            target: v,
                            offset: ["start start", "end start"]
                        }),
                        {
                            scrollYProgress: j
                        } = (0, o.L)({
                            target: g,
                            offset: ["start start", "end end"]
                        }),
                        w = (0, r.G)(b, [.1, .8], [.8, .3]),
                        y = (0, r.G)(b, [.1, .8], [1, .66]),
                        N = n ? ["0vh", "20px"] : ["0vh", "75px"],
                        P = (0, r.G)(b, [.1, .8], N),
                        B = (0, r.G)(b, [.1, .8], ["0vw", "6vw"]),
                        k = "M 100 50 C 300 338.50 500 -95.30 700 252.70 C 900 584.60 1100 61.70 1300 283.40 C 1500 522.69 1700 -22.75 1900 404.66 C 2100 605.62 2300 39.81 2500 295.48 C 2700 488.29 2900 -2.48 3100 318.58 C 3300 410.78 3500 -117.82 3700 215.56",
                        F = n ? ["6%", "60%", "65%"] : ["6%", "95%"],
                        E = n ? [.1, .9, 1] : [.05, 1],
                        O = (0, r.G)(j, E, F),
                        Q = (0, r.G)(j, [0, 1], ["-3%", "-56%"]),
                        H = n ? ["0", "350vw"] : ["0vw", "120vw"],
                        U = n ? ["0", "-350vw"] : ["0vw", "-120vw"],
                        R = (0, r.G)(j, [0, .15], H),
                        L = (0, r.G)(j, [0, .15], [1, 4]),
                        _ = (0, r.G)(j, [0, .15], [1, .1]),
                        M = (0, r.G)(j, [0, .15], U);
                    return (0, te.jsxs)(Je, {
                        children: [(0, te.jsx)(Ze, {
                            isOpen: d,
                            onClose: () => m(!1)
                        }), (0, te.jsxs)("div", {
                            className: l,
                            ref: v,
                            children: [(0, te.jsxs)(qe, {
                                children: ["INTERNATIONAL", (0, te.jsx)("br", {}), "FULL-THROTTLE"]
                            }), (0, te.jsx)(Xe, {
                                text: "REGISTER NOW",
                                onClick: () => {
                                    if (u.current) {
                                        const e = 3.2 * window.innerHeight,
                                            n = u.current.getBoundingClientRect().top + window.scrollY + e;
                                        window.scrollTo({
                                            top: n,
                                            behavior: "smooth"
                                        })
                                    }
                                }
                            }), (0, te.jsx)("button", {
                                className: S,
                                onClick: () => m(!0),
                                children: "Schedule"
                            }), (0, te.jsx)(i.P.img, {
                                src: ie,
                                className: p
                            }), (0, te.jsx)(i.P.img, {
                                src: Ae,
                                className: x,
                                style: {
                                    scale: w,
                                    opacity: y,
                                    y: P,
                                    x: B
                                }
                            })]
                        }), (0, te.jsx)("div", {
                            className: C,
                            children: (0, te.jsx)("div", {
                                ref: g,
                                className: T,
                                children: (0, te.jsx)("div", {
                                    className: I,
                                    children: (0, te.jsxs)(i.P.div, {
                                        className: z,
                                        style: {
                                            x: Q
                                        },
                                        children: [(0, te.jsx)(i.P.img, {
                                            src: ce,
                                            className: h,
                                            style: {
                                                x: R,
                                                scale: L,
                                                opacity: _
                                            }
                                        }), (0, te.jsx)(i.P.img, {
                                            src: ce,
                                            className: f,
                                            style: {
                                                scale: L,
                                                opacity: _,
                                                x: M,
                                                rotate: 180
                                            }
                                        }), (0, te.jsxs)("svg", {
                                            width: "3800",
                                            height: "500",
                                            viewBox: "0 0 3800 500",
                                            className: D,
                                            children: [(0, te.jsx)("path", {
                                                d: k,
                                                stroke: "#382920",
                                                strokeWidth: "90",
                                                fill: "none"
                                            }), (0, te.jsx)("path", {
                                                d: k,
                                                stroke: "#f7f7ffff",
                                                strokeWidth: "4",
                                                fill: "none",
                                                strokeDasharray: "18 18",
                                                strokeLinecap: "round"
                                            })]
                                        }), (0, te.jsx)(Ye, {
                                            title: "About Us",
                                            pathD: k,
                                            offsetDistancePercent: "25%",
                                            scrollYProgress: j,
                                            visibleRange: [.2, .3]
                                        }), (0, te.jsx)(We, {
                                            ref: u,
                                            title: "categories",
                                            pathD: k,
                                            scrollYProgress: j,
                                            visibleRange: [.4, .6]
                                        }), (0, te.jsx)(Ge, {
                                            title: "Past Drivers",
                                            pathD: k,
                                            scrollYProgress: j,
                                            visibleRange: [.7, .8],
                                            isMobileView: n
                                        }), (0, te.jsx)(Ve, {
                                            title: "In association with",
                                            pathD: k,
                                            scrollYProgress: j,
                                            visibleRange: [.97, 1]
                                        }), (0, te.jsx)(i.P.div, {
                                            className: X,
                                            style: {
                                                width: "60px",
                                                height: "107px",
                                                offsetPath: 'path("'.concat(k, '")'),
                                                offsetDistance: O,
                                                offsetRotate: "auto",
                                                transform: "rotate(270deg)",
                                                top: "100px"
                                            },
                                            children: (0, te.jsx)(Ke, {
                                                src: Z,
                                                alt: "car"
                                            })
                                        })]
                                    })
                                })
                            })
                        })]
                    })
                }
        }
    }
]);
//# sourceMappingURL=426.839b0a24.chunk.js.map