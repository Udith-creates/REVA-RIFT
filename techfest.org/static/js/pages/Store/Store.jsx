import React from "react";
import StoreCard from "./StoreCard";
import styles from "./Store.module.css";

import one from "./assets/one.webp";
import two from "./assets/two.webp";
import three from "./assets/three.webp";
import four from "./assets/four.webp";
import five from "./assets/five.webp";
import six from "./assets/six.webp";
import seven from "./assets/seven.webp";
import eight from "./assets/eight.webp";
import nine from "./assets/nine.webp";
import ten from "./assets/ten.webp";
import eleven from "./assets/eleven.webp";
import twelve from "./assets/twelve.webp";



function Store() {
  const products = [
    { image: one, title: "IITB Hoodie Cyberpunk", description: "Cyberpunk | Premium", link: "https://thedopaminestore.in/products/iit-bombay-premium-hoodie-cyberpunk" },
    { image: two, title: "IITB Acid Wash Tee", description: "Acid Wash | Premium", link: "https://thedopaminestore.in/products/iit-bombay-acid-wash-pack-the-man" },
    { image: three, title: "IITB Gamers Tee", description: "Gaming Style | Premium", link: "https://thedopaminestore.in/products/iit-bombay-premium-t-shirt-gamers" },
    { image: four, title: "IITB Game Start Tee", description: "Game Start | Premium", link: "https://thedopaminestore.in/products/iit-bombay-premium-t-shirt-let-the-game-start" },
    { image: five, title: "IITB Acid Wash Red", description: "Acid Wash | Red", link: "https://thedopaminestore.in/products/iit-bombay-acid-wash-cyber-red" },
    { image: six, title: "IITB Cyber Red Hoodie", description: "Cyber Red | Premium", link: "https://thedopaminestore.in/products/iit-bombay-premium-hoodie-cyber-red" },
    { image: seven, title: "IITB the Split Tee", description: "Split Tee | Premium", link: "https://thedopaminestore.in/products/iit-bombay-the-split-240-gsm-premium" },
    { image: eight, title: "IITB Super Mario Hoodie", description: "Super Mario | Premium", link: "https://thedopaminestore.in/products/iit-bombay-premium-hoodie-super-mario" },
    { image: nine, title: "IITB OZ Tee", description: "Super Mario | Premium", link: "https://thedopaminestore.in/products/iit-bombay-premium-hoodie-cyberpunk-copy" },
    { image: ten, title: "IITB Export Varient", description: "White Flame | Premium", link:"https://thedopaminestore.in/products/iit-bombay-export-variant-the-white-flame-limited-edition" },
    { image: eleven, title: "IITB Pac of Yellow Hoodie ", description: "Pack of Yellow | Premium", link:"https://thedopaminestore.in/products/iit-bombay-premium-hoodie-pac-of-yellow" },
    { image: twelve, title: "IITB Mousepad", description: "Mouse Pad | Premium", link:"https://thedopaminestore.in/products/techfest-iit-bombay-mousepad-premium-stitched" },


  ];

  return (
    <div className={styles.stores_cont}>
      <h1 className={styles.title}>STORE</h1>

      {products.map((product, index) => (
        <StoreCard key={index} {...product} />
      ))}
    </div>
  );
}

export default Store;
