import React from "react";
import styles from "./ContactUs.module.css";

import container from "./assets/container.svg";
import rect from "./assets/rect.svg";

import aditya from "./assets/aditya.png";
import anand from "./assets/anand.png";
import ansh from "./assets/ansh.png";
import anurag from "./assets/anurag.png";
import avhad from "./assets/avhad.png";
import jaya from "./assets/jaya.png";
import devam from "./assets/devam.png";
import dhruvam from "./assets/dhruvam.png";
import ganya from "./assets/ganya.png";
import himanshi from "./assets/himanshi.png";
import ishaan from "./assets/ishaan.png";
import ishan from "./assets/ishan.png";
import jha from "./assets/jha.png";
import manish from "./assets/manish.png";
import mayank from "./assets/mayank.png";
import mohit from "./assets/mohit.png";
import parv from "./assets/parv.png";
import prajwal from "./assets/prajwal.png";
import rachit from "./assets/rachit.png";
import shah from "./assets/shah.png";
import tara from "./assets/tara.png";
import tarun from "./assets/tarun.png";
import vassu from "./assets/vassu.png";
import basil1 from "./assets/basil.png";

const ManagerCard = ({ img, name, role, email, phone, hideInfo = false }) => (
  <div className={styles.cardImg}>
    <img src={container} alt="basil" className={styles.basil} />
    <img src={img} alt={name} className={styles.overlay} />
    <p className={styles.name}>{name}</p>
    <p className={styles.designation}>{role}</p>
    {!hideInfo && (
      <div className={styles.infoBox}>
        <img src={rect} className={styles.rect} alt="" />
        <p className={styles.email}>
          {email}
          {phone && (
            <>
              <br />
              {phone}
            </>
          )}
        </p>
      </div>
    )}
  </div>
);

const ContactUs = () => {
  return (
    <div className={styles.bg}>
      <div className={styles.contactUsContainer}></div>
      <div className={styles.man}></div>

      <div className={styles.contactCards}>
        
        {/* Scroll Arrow Animation */}
        <div className={styles.scrollDown}>
          <span></span>
          <span></span>
          <p>Scroll Down</p>
        </div>

        {/* Competitions Managers */}
        <div className={styles.card}>
          <div className={styles.managers}>
            <ManagerCard
              img={devam}
              name="DEVAM JASANI"
              role="COMPETITIONS MANAGER"
              email="devam@techfest.org"
              phone="+91 8469218000"
            />
            <ManagerCard
              img={jaya}
              name="JAYA MEENA"
              role="COMPETITIONS MANAGER"
              email="jaya@techfest.org"
              phone="+91 9004619906"
            />
            <ManagerCard
              img={avhad}
              name="VAIBHAV AVHAD"
              role="COMPETITIONS MANAGER"
              email="vaibhav@techfest.org"
              phone="+91 9373189754"
            />
          </div>
          <h1>competitions manager</h1>
        </div>

        {/* Hospitality */}
        <div className={styles.card}>
          <div className={styles.managers}>
            <ManagerCard
              img={manish}
              name="MANISH CHAHAR"
              role="HOSPITALITY & MARKETING MANAGER"
              email="manish@techfest.org"
              phone="+91 9772790419"
            />
            <ManagerCard
              img={mohit}
              name="MOHIT DOKE"
              role="HOSPITALITY & MARKETING MANAGER"
              email="mohit@techfest.org"
              phone="+91 0000000000"
            />
          </div>
          <h1>hospitality & marketing managers</h1>
        </div>

        {/* Marketing */}
        <div className={styles.card}>
          <div className={styles.managers}>
            <ManagerCard
              img={jha}
              name="AYUSH JHA"
              role="MARKETING MANAGER"
              email="ayush@techfest.org"
              phone="+91 8766938741"
            />
            <ManagerCard
              img={vassu}
              name="VASSU SHARMA"
              role="MARKETING MANAGER"
              email="vassu@techfest.org"
              phone="+91 8306628479"
            />
            <ManagerCard
              img={anand}
              name="ANAND SHINDE"
              role="MARKETING & FnB MANAGER"
              email="anand@techfest.org"
              phone="+91 7447590599"
            />
          </div>
          <h1>marketing manager</h1>
        </div>

        {/* Media & Publicity */}
        <div className={styles.card}>
          <div className={styles.managers}>
            <ManagerCard
              img={aditya}
              name="ADITYA KHANDEGAR"
              role="MEDIA & PUBLICITY MANAGER"
              email="aditya@techfest.org"
              phone="+91 7828266322"
            />
            <ManagerCard
              img={rachit}
              name="RACHIT KUMAR"
              role="MEDIA & PUBLICITY MANAGER"
              email="rachit@techfest.org"
              phone="+91 8619466592"
            />
          </div>
          <h1>media & publicity managers</h1>
        </div>

        {/* Exhibitions */}
        <div className={styles.card}>
          <div className={styles.managers}>
            <ManagerCard
              img={anurag}
              name="ANURAG ETARVI"
              role="EXHIBITIONS MANAGER"
              email="anurag@techfest.org"
              phone="+91 8394066010"
            />
            <ManagerCard
              img={ishaan}
              name="ISHAAN SRIVASTAVA"
              role="EXHIBITIONS MANAGER"
              email="ishaansrivastava@techfest.org"
              phone="+91 9651827686"
            />
            <ManagerCard
              img={prajwal}
              name="PRAJWAL TALWALKAR"
              role="EXHIBITIONS MANAGER"
              email="prajwal@techfest.org"
              phone="+91 9423115250"
            />
          </div>
          <h1>exhibitions managers</h1>
        </div>

        {/* Web & Creatives */}
        <div className={styles.card}>
          <div className={styles.managers}>
            <ManagerCard
              img={ganya}
              name="GANESH CHANDAN"
              role="WEB MANAGER"
              email="ganesh@techfest.org"
              phone="+91 7385241409"
            />
            <ManagerCard
              img={parv}
              name="PARV AGRAWAL"
              role="CREATIVES MANAGER"
              email="parv@techfest.org"
              phone="+91 9926005216"
            />
          </div>
          <h1>web & creatives manager</h1>
        </div>

        {/* Ozone & TechX */}
        <div className={styles.card}>
          <div className={styles.managers}>
            <ManagerCard
              img={himanshi}
              name="HIMANSHI GARG"
              role="OZONE MANAGER"
              email="himanshi@techfest.org"
              phone="+91 8000787496"
            />
            <ManagerCard
              img={tara}
              name="TARACHAND SHARMA"
              role="OZONE & TECHNOHOLIX MANAGER"
              email="tarachand@techfest.org"
              phone="+91 8000389245"
            />
            <ManagerCard
              img={tarun}
              name="TARUN RAWAT"
              role="TECHNOHOLIX MANAGER"
              email="tarunrawat@techfest.org"
              phone="+91 9625295009"
            />
          </div>
          <h1>ozone & techx manager</h1>
        </div>

        {/* Infrastructure */}
        <div className={styles.card}>
          <div className={styles.managers}>
            <ManagerCard
              img={ansh}
              name="ANSH YADAV"
              role="INFRASTRUCTURE MANAGER"
              email="ansh@techfest.org"
              phone="+91 9004596905"
            />
            <ManagerCard
              img={shah}
              name="AADITYA SHAH"
              role="INFRASTRUCTURE MANAGER"
              email="aaditya@techfest.org"
              phone="+91 8109631465"
            />
          </div>
          <h1>infrastructure manager</h1>
        </div>

        {/* Lectures & Robowars */}
        <div className={styles.card}>
          <div className={styles.managers}>
            <ManagerCard
              img={mayank}
              name="MAYANK MUDGAL"
              role="LECTURES MANAGER"
              email="mayankmudgal.techfest@gmail.com"
              phone="+91 9711405417"
            />
            <ManagerCard
              img={dhruvam}
              name="DHRUVAM VAGHASIYA"
              role="LECTURES & ROBOWARS MANAGER"
              email="dhruvam@techfest.org"
              phone="+91 9359243212"
            />
          </div>
          <h1>lectures & robowars manager</h1>
        </div>

        {/* Overall Coordinators */}
        <div className={styles.card}>
          <div className={styles.ocs}>
            <ManagerCard
              img={basil1}
              name="BASIL FARUQUI"
              role="OVERALL COORDINATOR"
              hideInfo
            />
            <ManagerCard
              img={ishan}
              name="ISHAN PATNI"
              role="OVERALL COORDINATOR"
              hideInfo
            />
          </div>
          <h1>overall coordinator</h1>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
