import React, { useState, useEffect } from "react";
import styles from "./LectureMap.module.css";

// World map
import worldmap from "./../../Exhibitions/assets/worldMap.png";
import dot from "./../../Exhibitions/assets/dot.svg";

import europe from '../assets/mapContent/Europe/EUROPE.jpg';
import EastUSA from '../assets/mapContent/East USA/EASTUSA.jpg';
import WestUSA from '../assets/mapContent/West USA/WESTUSA.jpg';
import SouthEastAsia from '../assets/mapContent/SouthEast Asia/Southeast-Asia.jpg';
import Australia from '../assets/mapContent/Australia/AUSTRALIA.jpg';
import NorthEastAsia from '../assets/mapContent/NorthEast Asia/Northeast-Asia.jpg';


// import im1 from './assets/mapContent/img1.png'


// importing map content
// Europe
import andrew from './../assets/mapContent/Europe/andrew.jpg';
import bjarne from './../assets/mapContent/Europe/bjarne.jpg';
import bruce from './../assets/mapContent/Europe/bruce.jpg';
import jurgen from './../assets/mapContent/Europe/jurgen.jpg';
import kurt from './../assets/mapContent/Europe/kurt.jpg';
import lars from './../assets/mapContent/Europe/Lars.jpg';
import lyn from './../assets/mapContent/Europe/lyn.jpg'; 
import serge from './../assets/mapContent/Europe/serge.jpg';
import tarja from './../assets/mapContent/Europe/Tarja-Photo.jpg';
import richardj from './../assets/mapContent/Europe/Richard J Roberts.jpg';

// import robert from './../assets/mapContent/Europe/robert.jpg';

// East USA
import arvind from './../assets/mapContent/East USA/arvind.jpg';
import bob from './../assets/mapContent/East USA/bob.jpg';
import charles from './../assets/mapContent/East USA/charles.jpg';
 import eric from './../assets/mapContent/East USA/eric.jpg';
import henry from './../assets/mapContent/East USA/henry.jpg';
import john from './../assets/mapContent/East USA/john.jpg';
import kathryn from './../assets/mapContent/East USA/Kathryn.jpg';
import kevin from './../assets/mapContent/East USA/kevin.jpg';
import vint from './../assets/mapContent/East USA/vint.jpg';

// Australia
import malcolm from './../assets/mapContent/Australia/malcolm.jpg';
import simon from './../assets/mapContent/Australia/simon.jpg';
import marlene from './../assets/mapContent/Australia/marlene.jpg';


// West USA
import allen from './../assets/mapContent/West USA/allen.jpg';
import anima from './../assets/mapContent/West USA/anima.jpg';
import erick from './../assets/mapContent/West USA/erick.jpg';
import gurtej from './../assets/mapContent/West USA/gurtej.jpg';
import mark from './../assets/mapContent/West USA/mark.jpg';
import randy from './../assets/mapContent/West USA/randy.jpg';
import robert from './../assets/mapContent/West USA/robert.jpg';
import ryan from './../assets/mapContent/West USA/Ryan.jpg';



//Northwest Asia Asia
import kilnan from './../assets/mapContent/NorthEast Asia/kilnan.jpg';
import minliang from './../assets/mapContent/NorthEast Asia/minliang.jpg';
import patrick from './../assets/mapContent/NorthEast Asia/patrick.jpg';
import tasuku from './../assets/mapContent/NorthEast Asia/tasuku.jpg';

//SouthWest Asia
import apj from './../assets/mapContent/SouthEast Asia/APJ.jpg';
import abhinav from './../assets/mapContent/SouthEast Asia/Abhinav Bindra.jpg';
import ada from './../assets/mapContent/SouthEast Asia/Ada Yonath.jpg';
import dalai from './../assets/mapContent/SouthEast Asia/Dalai Lama.jpg';
import dasho from './../assets/mapContent/SouthEast Asia/Dasho.jpg';
import radhakrishnan from './../assets/mapContent/SouthEast Asia/K radhakrishnan.jpg';
import manohar from './../assets/mapContent/SouthEast Asia/Manohar.jpg';
import narayanm from './../assets/mapContent/SouthEast Asia/Narayan Murthy.jpg';
import Rana from './../assets/mapContent/SouthEast Asia/Rana.jpg';
import narayan from './../assets/mapContent/SouthEast Asia/V Narayan.jpeg';
import zaheer from './../assets/mapContent/SouthEast Asia/Zaheer Khan.png';



const LectureMap = () => {
  const [hoveredCity, setHoveredCity] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 700);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 700);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // cityData shortened in this snippet
  const cityData = [
    { name: 'Europe', x: '51%', y: '42%', info: 'Info About Europe',image: europe, in1name: 'Andrew Ng',in2name: 'Bjarne Stroustrup',in3name: 'Dr. Bruce Allen',in4name: 'Jürgen Schmidhuber',in5name: 'Kurt Wüthrich',in6name: 'Lars Rasmussen',in7name:'Lyn Evans',in8name:'Sir Richard J. Roberts', in9name:'Serge Haroche',in10name:'Tarja Halonen', in1cont: 'UK',in2cont: 'Denmark',in3cont: 'Germany',in4cont: 'Germany',in5cont: 'Switzerland',in6cont: 'Denmark',in7cont:'UK',in8cont:'UK', in9cont:'France',in10cont:'Finland', info1: 'A pioneer in online education. Co-Founder of Coursera and Co-Founder and Head of Google Brain', info2: 'Creator and Developer of the C++ programming language. Managing Director at Morgan Stanley', info3: 'Director of the Max Planck Institute for Gravitional Physics', info4: 'Director for Dalle Molle Institute for AI Research. Father of Modern AI and recognised for his work in Deep Learning and AI', info5: 'Recipient of the Nobel Prize in Chemistry for developing NMR methods', info6: 'Co-Founder of Google Maps and Ex-Director of Engineering for Facebook',info7:'Project Leader of the worlds largest particle collider, the Large Hadron Collider and the Director of the Linear Collider Collaboration',info8:'Nobel Laureate in Physiology or Medicine for the discovery of introns in eukaryotic DNA',info9:'Nobel Laureate in Physics for work on the individual quantum systems and study of the photon',info10:'The 11th and First woman President of Finland ', image1: andrew, image2: bjarne, image3: bruce, image4: jurgen, image5: kurt, image6: lars, image7: lyn, image8: richardj, image9: serge, image10: tarja},
    { name: 'West USA', x: '23%', y: '53%', info: 'Info About West USA', image: WestUSA, in1name: 'Allen Blue',in2name: 'Anima Anandkumar',in3name: 'Eric Klinker',in4name: 'Gurtej Sandhu',in5name: 'Mark Papermaster',in6name: 'Dr. Randy Schekman',in7name:'Robert J. Mical',in8name:'Ryan Germick', in1cont: 'West USA',in2cont: 'West USA',in3cont: 'West USA',in4cont: 'West USA',in5cont: 'West USA',in6cont: 'West USA',in7cont:'West USA',in8cont:'West USA', info1: 'Co-Founder and VP of Product Management at LinkedIn. An experienced product executive and skilled designer', info2: 'Director of ML research at NVIDIA. Bren Professor of Computing at the California Institute of Technology', info3: 'Co-Founder of Resilio Inc. and fomer CEO of BitTorrent', info4: 'Senior Fellow and VP at Micron Technology. The all-time seventh most prolific inventor in the world with 1350+ USA patents', info5: 'Chief Technology Officer and Executive Vice President of Technology and Engineering at AMD', info6: 'Nobel Prize winner for Physiology or Medicine for work on cell membrane vesicle trafficking',info7:'Director of Games at Google. Famously known as the inventor of Attari Lynx',info8:'Principal Designer at Google and Head of Google Doodle humanising their technology', image1: allen, image2: anima, image3: erick, image4: gurtej, image5: mark, image6: randy, image7: robert, image8: ryan},
    { name: 'East USA', x: '35%', y: '47%', info: 'Info About East USA', image: EastUSA, in1name: 'Arvind Krishna',in2name: 'Bob Frankston',in3name: 'Charles Sevevrence',in4name: 'Eric S. Maskin',in5name: 'Henry Throop',in6name: 'Dr. John C. Mather',in7name:'Kathryn Leuders',in8name:'Kevin Nolan',in9name: 'Vint Cerf', in1cont: 'East USA',in2cont: 'East USA',in3cont: 'East USA',in4cont: 'East USA',in5cont: 'East USA',in6cont: 'East USA',in7cont:'East USA',in8cont:'East USA',in9cont:'East USA', info1: 'Chairman and CEO of IBM', info2: 'Co-Founder of Software Arts and Co-Creater of the VisiCalc spreadsheet program', info3: 'Executive Director of the Sakai Foundation and the First Chief Architect of the Sakai Project', info4: 'Nobel Laureate in Economics for laying the foundations of mechanism design theory', info5: 'Member of the Science team for NASA\'s New Horizons mission to Pluto and the Kuiper Belt', info6: 'American Astrophysicist and Cosmologist. Recipient of the Nobel Prize in Physics for his work on the COBE',info7:'Former Associate Administrator of the Human Exploration and Operations Mission Directorate',info8:'Former English professional footballer. President and CEO of GE Appliances, a Haier Company',info9:'Vice President and Chief Internet Evangelist for Google. Winner of the Turing Award and recognised as the Father of the Internet', image1: arvind, image2: bob, image3: charles, image4: eric, image5: henry, image6: john, image7: kathryn, image8: kevin, image9: vint},
    { name: 'NorthEast Asia', x: '76%', y: '60%', info: 'Info About NorthEast Asia', image:NorthEastAsia,in1name:'Kilnam Chon',in2name:'Min-Liang Tan',in3name:'Patrick Dai',in4name:'Dr. Tasuku Honjo',in1cont:'South Korea',in2cont:'Singapore',in3cont:'China',in4cont:'Japan',info1:'A South Korean computer scientist, he developed the first Internet in Asia, called SDN, in 1982.',info2:'A Singaporean entrepreneur, he is the co-founder and CEO of the gaming hardware company Razer Inc.',info3:'He is the CEO and co-founder of Qtum Foundation, one of the best open-sourced public blockchain platforms.',info4:'A Japanese physician-scientist and immunologist, he won the Nobel Prize in Physiology or Medicine in 2018.',image1: kilnan,image2:minliang,image3:patrick,image4:tasuku },
    { name: 'Australia', x: '77%', y: '78%', info: 'Info About Australia', image: Australia,in1name:'Kevin Rudd', in2name:'Malcolm Turnbull',in3name:'Marlene Kanga',in4name:'Simon Taufel',in1cont:'Australia',in2cont:'Australia',in3cont:'Australia',in4cont:'Australia',info1:'Australian diplomat and former politician who served as the 26th prime minister of Australia' ,info2:'Former lawyer, investment banker, venture capitalist, and journalist, he was the 29th Prime Minister of Australia.',info3:'An Australian engineer, she was the President of the World Federation of Engineering Organisations (WFEO).',info4:'Formerly a member of the ICC Elite umpire panel, he has won five consecutive ICC Umpire of the Year awards.',image1:kevin,image2:malcolm, image3:marlene, image4:simon },
    { name: 'SouthEast Asia', x: '66%', y: '58%', info: 'Info About SouthEast Asia', image: SouthEastAsia,in1name: 'Abhinav Bindra',in2name: 'Dr. Ada Yonath',in3name: 'Late Dr. A. P. J. Abdul Kalam',in4name:'His Holiness the 14th Dalai Lama',in5name:'Dasho Tshering Tobgay', in6name:'K. Radhakrishnan',in7name:'Late Manohar Parrikar',in8name:'N R Narayan Murthy',in9name:'Rana Daggubati',in10name:'Dr. V. Narayanan',in11name:'Zaheer Khan', in1cont: 'India',in2cont: 'Israel',in3cont: 'India',in4cont:'India',in5cont:'Bhutan', in6cont:'India',in7cont:'India',int8cont:'India',in9cont:'India',in10cont:'India',in11cont:'India', info1: 'An Indian businessman and retired sport shooter, he is the first Indian to win an Olympic Gold Medal.', info2: 'Nobel Laureate in Chemistry for her work on the structure of ribosomes, she is an Israeli crystallographer.', info3: 'Former President of India, he was an aerospace scientist, popularly known as The Missile Man of India.',info4:'The spiritual leader of Tibet, he is a recipient of the Nobel Peace Prize and calls himself a simple Buddhist monk.',info5:'Leader of the People\'s Democratic Party, he is an environmentalist and former PM of Bhutan.',info6:'Former Chairman of ISRO, he is a space scientist often known as the Man Behind the Mangalyaan Mission.',info7:'Former Minister of Defence, he was an Indian politician, leader of the Bharatiya Janata Party, and CM of Goa.',info8:'Founder of tech giant Infosys, he is a billionaire businessman, often called the Father of the Indian IT sector.',info9:'One of the most established leading actors in Indian cinema, he is an entrepreneur and VFX coordinator.',info10:'Distinguished Scientist at ISRO who is currently Director of Liquid Propulsion Systems Centre',info11:'Part of the International Cricket World Cup 2011\'s winning Dream Team, he is one of the best fast bowlers.', image1: abhinav, image2: ada, image3: apj, image4: dalai, image5: dasho, image6: radhakrishnan,image7: manohar,image8:narayanm,image9:Rana,image10:narayan,image11:zaheer },
  ];

  return (
    <div className={styles.worldMapContainer}>
      <img src={worldmap} alt="World Map" className={styles.mapImage} />

      {/* {cityData.map((city, index) => (
        <div
          key={index}
          className={styles.cityCircle}
          style={{ left: city.x, top: city.y }}
          onMouseEnter={!isMobile ? () => setHoveredCity(city) : undefined}
          onMouseLeave={!isMobile ? () => setHoveredCity(null) : undefined}
          onClick={isMobile ? () => setHoveredCity(city) : undefined}
        />
      ))} */}
      {cityData.map((city, index) => (
  <img
    key={index}
    src={dot} // use your dot.svg
    alt={city.name}
    className={styles.cityDot} // new CSS class
    style={{ left: city.x, top: city.y }}
    onMouseEnter={!isMobile ? () => setHoveredCity(city) : undefined}
    onMouseLeave={!isMobile ? () => setHoveredCity(null) : undefined}
    onClick={isMobile ? () => setHoveredCity(city) : undefined}
  />
))}


      {hoveredCity && (
        <>
          {isMobile && (
            <div
              className={styles.overlay}
              onClick={() => setHoveredCity(null)}
            />
          )}

          <div
            className={`${styles.dropdownMenu} ${
              isMobile ? styles.mobileDropdown : ""
            }`}
            style={
              !isMobile
                ? {
                    top: `calc(${hoveredCity.y} + 20px)`,
                    left: `calc(${hoveredCity.x} + 20px)`,
                  } // offset from dot
                : {}
            }
            onMouseEnter={
              !isMobile ? () => setHoveredCity(hoveredCity) : undefined
            }
            onMouseLeave={!isMobile ? () => setHoveredCity(null) : undefined}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.dropdownContent}>
              <div className={styles.cityImageContainer}>
                <img
                  src={hoveredCity.image}
                  alt={hoveredCity.name}
                  className={styles.dropdownImage}
                />
              </div>

              {[1, 2, 3, 4, 5, 6, 7, 8].map(
                (i) =>
                  hoveredCity[`info${i}`] && (
                    <div key={i} className={styles.cityInfoContainer}>
                      <img
                        src={hoveredCity[`image${i}`]}
                        alt={hoveredCity.name}
                        className={styles.ddinfo}
                      />
                      <div className={styles.mapData}>
                        <p className={styles.mapDataName}>
                          {hoveredCity[`in${i}name`]}
                        </p>
                        <p className={styles.mapDataCont}>
                          {hoveredCity[`in${i}cont`]}
                        </p>
                        <p className={styles.exInfoStyling}>
                          {hoveredCity[`info${i}`]}
                        </p>
                      </div>
                    </div>
                  )
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default LectureMap;
