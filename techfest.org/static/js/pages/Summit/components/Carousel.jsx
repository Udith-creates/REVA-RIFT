import React from 'react';
import { motion } from 'framer-motion';

import idfc from "../assets/idfc.png";
import mini from "../assets/mini.png";
import jio from "../assets/JioFinance.svg";
import visava from "../assets/visava.png";
import angelone from "../assets/angelone.webp";
import saviynt from "../assets/saviynt.jpeg";
import mobi from "../assets/mobi.png";
import ice from "../assets/ice.svg";


import style from './Carousel.module.css'

const images = [
  idfc,
  mini,
  jio,
  visava,
  angelone,
  saviynt,
  mobi,
  ice,
];

export default function App() {
  return (
    <div className={style.appWrapper}>

      <div className={style.container}>

        <div className={`${style.carouselViewport} ${style.fadeMask}`}>

          <div className={`${style.carouselTrack} ${style.animateScroll}`}>

            {images.map((src, index) => (
              <motion.div
                key={`original-${index}`}
                className={style.slide}
                whileHover={{ scale: 1.05, filter: 'brightness(1.5)' }}
              >
                <img
                  src={src}
                  alt={`Image ${index + 1}`}
                  className={style.slideImage}
                />
              </motion.div>
            ))}

            {images.map((src, index) => (
              <motion.div
                key={`clone-${index}`}
                className={style.slide}
                whileHover={{ scale: 1.05, filter: 'brightness(1.5)' }}
              >
                <img
                  src={src}
                  alt={`Image ${index + 1}`}
                  className={style.slideImage}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


