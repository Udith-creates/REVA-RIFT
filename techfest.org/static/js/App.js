import React, {
    useState,
    useEffect,
    lazy,
    Suspense
} from "react";
import "./App.css";
import "./styles/fonts.css";
import {
    ToastContainer
} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
    BrowserRouter as Router,
    Routes,
    Route
} from "react-router-dom";
import Navbar from "./components/Navbar/Navbar.jsx";
import SidebarLeft from "./components/Sidebar/SidebarLeft.jsx";
import SidebarRight from "./components/Sidebar/SidebarRight.jsx";
import Home from "./pages/Home/Home.jsx";
import Profile from "./pages/Profile/Profile.jsx";
import ComingSoon from "./components/ComingSoon/ComingSoon.jsx";

import Competitions from "./pages/Competitions/Competitions.jsx";
import CompiRegForm from "./pages/Competitions/CompiRegForm.jsx";
import CreateTeam from "./pages/Competitions/reg/CreateTeam.jsx";
import JoinTeam from "./pages/Competitions/reg/JoinTeam.jsx";
import LeaveTeam from "./pages/Competitions/reg/LeaveTeam.jsx";
import SingleParti from "./pages/Competitions/reg/SingleParti.jsx";
import DissolveTeam from "./pages/Competitions/reg/DissolveTeam.jsx";

import Workshops from "./pages/Workshops/Workshops.jsx";
import WorkInternal from "./pages/Workshops/WorkInternal.jsx";
import WorkRegForm from "./pages/Workshops/WorkRegForm.jsx";
import ComboWorkRegForm from "./pages/Workshops/combos/ComboWorkRegForm.jsx";
import ComboWorkInternal from "./pages/Workshops/combos/ComboWorkInternal.jsx";
import Map from "./pages/WorkshopMap/WorkshopMap.jsx";

// import Accommodation from "./pages/Accommodation/Accommodation.jsx";
import Exhibitions from "./pages/Exhibitions/Exhibitions.jsx";
import Lectures from "./pages/Lectures/Lectures.jsx";
import ContactUs from "./pages/ContactUs/ContactUs.jsx";
import EduFair from "./pages/EduFair/EduFair.jsx";
import Technoholix from "./pages/Technoholix/Technoholix.jsx";
import OtherAcco from "./pages/Accommodation/OtherAcco.jsx";
import BettingPortal from "./pages/BettingPortal/BettingPortal.jsx";
import OverallBetting from "./pages/BettingPortal/OverallBetting.jsx";

import SMP from "./pages/SocialMediaPartners/Smp.jsx";
import Store from "./pages/Store/Store.jsx";
import Media from "./pages/Media/Media.jsx";
import Legals from "./pages/Legals/Legals.jsx";
import Recognition from "./pages/Recognition/Recognition.jsx";
import Gallery from "./pages/Gallery/Gallery.jsx";
import Sponsors from "./pages/Sponsors/Sponsors.jsx";


import ScrollToTop from "./components/ScrollToTop/ScrollToTop.jsx";
import {
    AuthContextProvider
} from "./context/AuthContext.js";
import CompiInternal from "./pages/Competitions/CompiInternal.jsx";
import Loading from "./components/Loading/Loading.jsx";

import RoboReg from "./pages/Robowars/components/RoboReg.jsx";
import IFTReg from "./pages/IFT/components/IFTReg.jsx";
import IDRLReg from "./pages/IDRL/components/IDRLReg.jsx";
import SummitRegister from "./pages/Summit/components/RegForm.jsx";
import InnoChallenge from "./pages/InnoChallenge/InnovationChallenge.jsx";
import PostAcco from "./pages/Accommodation/PostAcco.jsx";
import PrivacyPolicy from "./pages/AppPrivacyPolicy/PrivacyPolicy.jsx";
import Esports from "./pages/Esports/Esports.jsx";
import QRScanner from "./components/QRScanner/QRScanner.jsx";

const TWMun = lazy(() =>
    import ("./pages/TWMUN/TWMUN.jsx"));
const Robowars = lazy(() =>
    import ("./pages/Robowars/Robowars.jsx"));
const Summit = lazy(() =>
    import ("./pages/Summit/Summit.jsx"));
const Pokemon = lazy(() =>
    import ("./pages/Pokemon/PokemonUpdated.jsx"));
const PokemonFiesta = lazy(() =>
    import ("./pages/PokemonFiesta/PokemonFiesta.jsx")
);
const PokemonGo = lazy(() =>
    import ("./pages/PokemonGo/PokemonGo.jsx"));
const IFT = lazy(() =>
    import ("./pages/IFT/IFT.jsx"));
const IDRL = lazy(() =>
    import ("./pages/IDRL/IDRL.jsx"));
const Accommodation = lazy(() =>
    import ("./pages/Accommodation/Accommodation.jsx"));

function App() {
    const [showLoader, setShowLoader] = useState(false);
    const [loadTime, setLoadTime] = useState(2000);

    useEffect(() => {
        // Detect if user is on mobile
        const isMobile = /Mobi|Android/i.test(navigator.userAgent);

        // Check if landing animation has already been shown
        const hasVisited = sessionStorage.getItem("hasVisited");

        if (!hasVisited && !isMobile) {
            setShowLoader(true);
            const start = Date.now();
            const timer = setTimeout(() => {
                const elapsed = Date.now() - start;
                setLoadTime(elapsed);
            }, 2000);

            // Mark as visited after first load
            sessionStorage.setItem("hasVisited", "true");

            return () => clearTimeout(timer);
        }
    }, []);

    if (showLoader) {
        return ( <
            Loading onFinish = {
                () => setShowLoader(false)
            }
            loadTime = {
                loadTime
            }
            />
        );
    }

    return ( <
        Router >
        <
        AuthContextProvider >
        <
        Navbar / >
        <
        ScrollToTop / >
        <
        SidebarLeft / >
        <
        Suspense fallback = { <
            div style = {
                {
                    textAlign: "center",
                    marginTop: "20vh"
                }
            } >
            Loading...
            <
            /div>
        } >
        <
        Routes >
        <
        Route path = "/"
        element = { < Home / >
        }
        /> <
        Route path = "/profile"
        element = { < Profile / >
        }
        /> <
        Route path = "/competitions"
        element = { < Competitions / >
        }
        /> <
        Route path = "/competitions/:compiName"
        element = { < CompiInternal / >
        }
        /> <
        Route path = "/competitions/:compiName/register"
        element = { < CompiRegForm / >
        }
        /> <
        Route path = "/competitions/:compiName/createteam"
        element = { < CreateTeam / >
        }
        /> <
        Route path = "/competitions/:compiName/jointeam"
        element = { < JoinTeam / >
        }
        /> <
        Route path = "/competitions/:compiName/leaveteam"
        element = { < LeaveTeam / >
        }
        /> <
        Route path = "/competitions/:compiName/singleparti"
        element = { < SingleParti / >
        }
        /> <
        Route path = "/competitions/:compiName/dissolveteam"
        element = { < DissolveTeam / >
        }
        /> <
        Route path = "/workshops"
        element = { < Workshops / >
        }
        /> <
        Route path = "/workshops/:workName"
        element = { < WorkInternal / >
        }
        /> <
        Route path = "/workshops/:workName/register"
        element = { < WorkRegForm / >
        }
        /> <
        Route path = "/workshops/combos/:comboName"
        element = { < ComboWorkInternal / >
        }
        /> <
        Route path = "/workshops/combos/:comboName/register"
        element = { < ComboWorkRegForm / >
        }
        /> <
        Route path = "/accommodation"
        element = { < PostAcco / >
        }
        /> <
        Route path = "/exhibitions"
        element = { < Exhibitions / >
        }
        /> <
        Route path = "/lectures"
        element = { < Lectures / >
        }
        /> <
        Route path = "/contactus"
        element = { < ContactUs / >
        }
        /> { /* <Route path="/sponsors" element={<ComingSoon />} /> */ } <
        Route path = "/sponsors"
        element = { < Sponsors / >
        }
        />

        { /* <Route path="/store" element={<Store />} /> */ } <
        Route path = "/store"
        element = { < ComingSoon / >
        }
        />

        <
        Route path = "/aboutus/smp"
        element = { < SMP / >
        }
        /> { /* <Route path="/aboutus/smp" element={<ComingSoon />} /> */ } <
        Route path = "/aboutus/history"
        element = { < ComingSoon / >
        }
        /> <
        Route path = "/aboutus/media"
        element = { < Media / >
        }
        /> <
        Route path = "/aboutus/legals"
        element = { < Legals / >
        }
        /> <
        Route path = "/aboutus/recognition"
        element = { < Recognition / >
        }
        /> <
        Route path = "/aboutus/gallery"
        element = { < ComingSoon / >
        }
        /> <
        Route path = "/summit"
        element = { < Summit / >
        }
        /> <
        Route path = "/summit/register"
        element = { < SummitRegister / >
        }
        /> <
        Route path = "/twmun"
        element = { < TWMun / >
        }
        /> <
        Route path = "/fullthrottle"
        element = { < IFT / >
        }
        /> <
        Route path = "/fullthrottle/:catName/register"
        element = { < IFTReg / >
        }
        /> <
        Route path = "/robowars"
        element = { < Robowars / >
        }
        /> <
        Route path = "/robowars/:catName/register"
        element = { < RoboReg / >
        }
        /> <
        Route path = "/innovationchallenge"
        element = { < InnoChallenge / >
        }
        /> <
        Route path = "/techx"
        element = { < Technoholix / >
        }
        /> <
        Route path = "/accodetails"
        element = { < OtherAcco / >
        }
        /> { /* <Route path="/pokemon" element={<ComingSoon />} /> */ } <
        Route path = "/pokemon"
        element = { < Pokemon / >
        }
        /> <
        Route path = "/pokemonfiesta"
        element = { < PokemonFiesta / >
        }
        /> <
        Route path = "/pokemongo"
        element = { < PokemonGo / >
        }
        /> { /* <Route path="/yoift" element={<IFT />} /> */ } <
        Route path = "/idrl"
        element = { < IDRL / >
        }
        /> <
        Route path = "/idrl/register"
        element = { < IDRLReg / >
        }
        /> { /* <Route path="/aboutus/media" element={<Media />} /> */ } <
        Route path = "/edufair"
        element = { < EduFair / >
        }
        /> <
        Route path = "/esports"
        element = { < Esports / >
        }
        /> <
        Route path = "/appprivacypolicy"
        element = { < PrivacyPolicy / >
        }
        /> <
        Route path = "/scanner"
        element = { < QRScanner / >
        }
        /> <
        Route path = "/betting"
        element = { < BettingPortal / >
        }
        /> <
        Route path = "/overallbet"
        element = { < OverallBetting / >
        }
        /> <
        Route path = "/map"
        element = { < Map / >
        }
        />

        <
        /Routes> <
        /Suspense>

        <
        SidebarRight / >

        <
        ToastContainer position = "bottom-right"
        autoClose = {
            4000
        }
        hideProgressBar = {
            false
        }
        newestOnTop = {
            false
        }
        closeOnClick pauseOnFocusLoss draggable pauseOnHover theme = "colored" /
        >
        <
        /AuthContextProvider> <
        /Router>
    );
}

export default App;