import React from 'react';
import styles from './Smp.module.css';
// import Abhishek from './assets/Abhishek.jpg';
// import Apporva from './assets/Apporva.png';
// import Atharva from './assets/Atharva.png';
// import  Activetechgyaan from './assets/Activetechgyaan.png';
// import  Mindfaces from './assets/Mindfaces.png';
// import  Prashi from './assets/Prashi.png';
// import  kgfblogs from './assets/kgfblogs.png';
// import  Dhairya from './assets/Dhairya.png';

import  techburner from './assets/techburner.png';
import  mumbikernikhil from './assets/mumbikernikhil.png';
import  iqlipsenova from './assets/iqlipsenova.png';
import  trakintech from './assets/trakintech.png';
import  medhavi from './assets/medhavi.jpg';
import  techboy from './assets/techboy.jpeg';
import  sweet from './assets/yoursweet.jpg';
import  urgex from './assets/urgex.jpg';
import  ravi from './assets/ravi.jpg';


const partners =[
  {id: 1, image: medhavi, name:"Medhavi Singh"},
  {id: 2, image: techboy, name:"Techboy Deepak"},
  {id: 3, image: sweet, name:"Jyoti"},
  {id: 4, image: urgex, name:"Urgex"},
  {id: 5, image: ravi, name:"Ravi"},

  // {id: 5, image: Prashi, name:"Prashi Jain"},
  // {id: 6, image: Mindfaces, name:"Mind Faces"},
  // {id: 7, image: kgfblogs, name:"kgf_blogs"},
  // {id: 8, image: Activetechgyaan, name:"Activetechgyaan"},

  
];

const partnerprev = [
  {id: 1, image: techburner, name:"Tech Burner"},
  {id: 2, image: iqlipsenova, name:"Iqlipse nova"},
  {id: 3, image: mumbikernikhil, name:"Mumbikernikhil"},
  {id: 4, image: trakintech, name:"Trakintech"},
 
];

const Smp = () => {
  return (
    
    <>
    <div className={styles.bg}>
      {/* <video
        autoPlay
        loop
        muted
        playsInline
        className="background-video"
      >
        <source src={require('./assets/vdo.mp4')} type="video/mp4" />
        Your browser does not support the video tag.
      </video> */}
    </div>

    <div className={styles.title}>
     Social Media Partners
    </div>
   <div className={styles.cardContainer}>
    {partners.map((partner) => (
          <div key={partner.id} className={styles.card}>
             
            <img src={partner.image} alt={partner.name} className={styles.image} />
           
            <div className={styles.name}>{partner.name}</div>
           </div>
           
        ))}
   </div>

   <div className={styles.title}>
     Previous Year Partners
    </div>
   <div className={styles.cardContainer}>
    {partnerprev.map((partner) => (
          <div key={partner.id} className={styles.card}>
             
            <img src={partner.image} alt={partner.name} className={styles.image} />
           
            <div className={styles.name}>{partner.name}</div>
           </div>
        
        ))}
   </div>

    </>
  );
}

export default Smp
