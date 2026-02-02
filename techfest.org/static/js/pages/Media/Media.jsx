import React from 'react';
import styles from './Media.module.css';

// Import all images (keeping your exact imports)
import i1 from "./media/2021/media/11.jpg"
import i2 from "./media/logo/TOI.jpg"
import i3 from "./media/2020/media/bolt.jpg"
import i4 from "./media/logo/hindustantimes.jpg"
import i5 from "./media/media2019/CA portal Launch - Maharashtra Times.jpg"
import i6 from "./media/logo/Maharashtra_Times.png"
import i7 from "./media/media2018/Android U - News 18 Hindi.png"
import i8 from "./media/logo/news18.jpg"
import i9 from "./media/2021/media/11.jpg"
import i10 from "./media/logo/zee-news-logo.jpg"
import i11 from "./media/2021/media/11.jpg"
import i12 from "./media/logo/The Hindu.jpg"
import i13 from "./media/media2018/Cyclothon - Times of India.png"
import i14 from "./media/logo/TOI.jpg"
import i15 from "./media/media2018/BARC Director-The Hindu.png"
import i16 from "./media/media2018/India Education Diary - Website and Theme release.png"
import i17 from "./media/logo/India-education-diary.png"
import i18 from "./media/media2017/2017 coverage/robowars - Hindustan Times.png"
import i19 from "./media/logo/hindustantimes.jpg"
import i20 from "./media/media2018/Maharashtra Times Theme Release.jpg"
import i21 from "./media/logo/Maharashtra_Times.png"
import i22 from "./media/media2017/2017 coverage/01-09-16 ADC news.JPG"
import i23 from "./media/logo/adc.jpeg"
import i24 from "./media/media2017/2017 coverage/19-07-16 Deccan Herald.jpg"
import i25 from "./media/logo/Deccan Herald.jpg"
import i26 from "./media/media2017/2017 coverage/Compi - DNA.PNG"
import i27 from "./media/logo/DNA.jpg"
import i28 from "./media/media2017/2017 coverage/CURED - DNA.JPG"
import i29 from "./media/media2017/2017 coverage/CURED - DNA.JPG"
import i30 from "./media/media2017/2017 coverage/The Free Press Journal_Mumbai_P-5_29-12-15.jpg"
import i31 from "./media/media2017/2017 coverage/The The Indian Express_Mumbai_P-7_27-12-15.jpg"
import i32 from "./media/logo/indian-express-logo.png"
import i33 from "./media/media2017/2017 coverage/The Times Of India_Mumbai_P-6_27-12-15-2.jpg"
import i34 from "./media/logo/TOI.jpg"
import i35 from "./media/2021/media/12.png"
import i36 from "./media/logo/hindustantimes.jpg"
import i37 from "./media/2020/media/einstein.png"
import i38 from "./media/media2018/Robowars Iran - Times of India.png"
import i39 from "./media/media2018/SPEAK launch - Maharashtra Times.png"
import i40 from "./media/logo/Maharashtra_Times.png"
import i41 from "./media/media2018/SPEAK launch - Mumbai Mirror.png"
import i42 from "./media/logo/mumbaimirror.png"
import i43 from "./media/media2018/SPEAK-launch-Bollywood-Hungama.png"
import i44 from "./media/logo/b_hungama.jpg"
import i45 from "./media/media2018/SSAP - DNA.png"
import i46 from "./media/logo/DNA.jpg"
import i47 from "./media/media2018/SSAP - Maharashtra Times.png"
import i48 from "./media/logo/Maharashtra_Times.png"
import i49 from "./media/media2018/VarunGandhi-TheHindu.png"
import i50 from "./media/logo/The Hindu.jpg"
import i51 from "./media/media2018/Viral Acharya - Economic Times.png"
import i52 from "./media/logo/economic times.jpeg"
import i53 from "./media/media2018/Viral Acharya - CNBC TV 18.png"
import i54 from "./media/logo/CNBCTV18.jpg"
import i55 from "./media/media2018/Viral Acharya - Indian Express.png"
import i56 from "./media/logo/indian-express-logo.png"
import i57 from "./media/media2018/Day 3 - Free Press Journal.png"
import i58 from "./media/logo/freepress.jpeg"
import i59 from "./media/media2017/2017 coverage/mumbai mirror 4jan.jpg"
import i60 from "./media/logo/mumbaimirror.png"
import i61 from "./media/media2017/2017 coverage/Mumbai Mirror_Mumbai_P-12_28-12-15.jpg"
import i62 from "./media/media2017/2017 coverage/Mumbai Mirror_Mumbai_P-13_28-12-15.jpg"
import i63 from "./media/media2017/2017 coverage/Navbharat Times_Mumbai_P-6_26-12-15.jpg"
import i64 from "./media/logo/nbt.jpeg"
import i65 from "./media/media2017/2017 coverage/The Free Press Journal_Mumbai_P-3_28-12-15.jpg"
import i66 from "./media/2021/media/3.jpg"
import i67 from "./media/logo/indian-express-logo.png"
import i68 from "./media/2020/media/vidyabalan.png"
import i69 from "./media/logo/The Hindu.jpg"
import i70 from "./media/media2017/2017 coverage/19-07-16 Deccan Herald.jpg"
import i71 from "./media/logo/Deccan Herald.jpg"
import i72 from "./media/media2017/2017 coverage/Compi - DNA.PNG"
import i73 from "./media/logo/DNA.jpg"
import i74 from "./media/media2017/2017 coverage/CURED - DNA.JPG"
import i75 from "./media/media2017/2017 coverage/Cured - The Asian Age.jpg"
import i76 from "./media/logo/The Asian Age.png"
import i77 from "./media/media2017/2017 coverage/Exhibitions - DNA.jpg"
import i78 from "./media/media2017/2017 coverage/Robo - Hindustan Times.jpg"
import i79 from "./media/media2017/2017 coverage/robowars - Mumbai Mirror.jpg"
import i80 from "./media/logo/mumbaimirror.png"
import i81 from "./media/media2017/2017 coverage/The Asian Age robowars.png"
import i82 from "./media/logo/The Asian Age.png"
import i83 from "./media/media2018/Viral Acharya Deccan Chronicle.png"
import i84 from "./media/logo/DeccanChronicle.jpg"
import i85 from "./media/media2017/2017 coverage/Modi Smart City.png"
import i86 from "./media/logo/bs.png"
import i87 from "./media/2021/media/4.jpeg"
import i88 from "./media/logo/TOI.jpg"
import i89 from "./media/2020/media/TOI-Robothespian.PNG"
import i90 from "./media/media2018/SSAP Launch - India Education Diary.png"
import i91 from "./media/logo/India-education-diary.png"
import i92 from "./media/media2018/SSAP - Times of India.png"
import i93 from "./media/media2018/The Hills Times - SSAP.png"
import i94 from "./media/logo/hill.jpg"
import i95 from "./media/media2018/The Hindu - Simon Taufel.png"
import i96 from "./media/logo/The Hindu.jpg"
import i97 from "./media/media2018/The-Pioneer-Zonals.png"
import i98 from "./media/logo/thepioneer.jpg"
import i99 from "./media/media2018/Dalai Lama -MidDay.png"
import i100 from "./media/logo/thepioneer.jpg"
import i101 from "./media/media2018/Robowars - Mumbai Mirror.png"
import i102 from "./media/logo/mumbaimirror.png"
import i103 from "./media/media2017/2017 coverage/Hindustan Times - Google and Microsoft.jpg"
import i104 from "./media/logo/hindustantimes.jpg"
import i105 from "./media/media2017/2017 coverage/Hindustan Times - Techfest National Quiz.png"
import i106 from "./media/media2017/2017 coverage/Hindustan Times Digital Literacy 15-07-17.png"
import i107 from "./media/media2017/2017 coverage/IMPower Campaign - Hindustan TImes.JPG"
import i108 from "./media/media2017/2017 coverage/ISMOKE DNA.png"
import i109 from "./media/media2017/2017 coverage/Lectures - Mumbai Mirror.jpg"
import i110 from "./media/media2017/2017 coverage/RTI Government - Times Of India.png"

// 2022 images
import n1 from "./media/2022/1.jpg"
import n2 from "./media/2022/2.png"
import n3 from "./media/2022/3.jpg"
import n4 from "./media/2022/4.jpg"
import n5 from "./media/2022/5.jpg"
import n6 from "./media/2022/6.jpg"
import n7 from "./media/2022/7.jpg"
import n8 from "./media/2022/8.jpg"
import n9 from "./media/2022/9.jpg"
import n10 from "./media/2022/10.jpg"
import n11 from "./media/2022/11.jpg"
import n12 from "./media/2022/12.jpg"
import n13 from "./media/2022/13.jpg"
import n14 from "./media/2022/14.png"
import n15 from "./media/2022/15.jpg"
import n16 from "./media/2022/16.png"
import n17 from "./media/2022/17.jpg"
import n18 from "./media/2022/18.jpg"
import n19 from "./media/2022/19.jpg"
import n20 from "./media/2022/20.jpg"
import n21 from "./media/2022/21.png"
import n22 from "./media/2022/22.png"
import n23 from "./media/2022/23.png"
import n24 from "./media/2022/24.jpg"
import n26 from "./media/2022/26.png"
import i22_15 from "./media/2022/22_15.jpg"

import "./stars.css"

// Media card component for better code organization
const MediaCard = ({ image, logo, link, title = "Click here to read the full article", isExternal = false }) => (
  <div className={styles.card}>
    <a 
      className={isExternal ? "" : styles.imagePopup} 
      href={link || image} 
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      title={title}
    >
      <img className={styles.cardImage} src={image} alt="Media coverage" />
    </a>
    {logo && (
      <div className={styles.cardBody}>
        <img src={logo} alt="Publication logo" className={styles.logoImage} />
      </div>
    )}
  </div>
);

const Media = () => {
  const iframeSources = [
    "https://www.youtube.com/embed/ZhY6tKMR-yE?si=ebxXQE0gwVMjxrqe",
    "https://www.youtube.com/embed/Azg7qOAvLwA?si=XxJ4ehip9yHSs8Xe",
    "https://www.youtube.com/embed/-DPF8Hx6haw?si=yAt7Avq5TAYLuolR",
    "https://www.youtube.com/embed/4alBMIq2LXw",
    "https://www.youtube.com/embed/As-AE4aSwKk",
    "https://www.youtube.com/embed/ZEbs-RwVguw",
    "https://www.youtube.com/embed/eSg3OtwnNwA",
    "https://www.youtube.com/embed/zCEiN2VsmFw",
    "https://www.youtube.com/embed/sBDtYoxqlYE",
    "https://www.youtube.com/embed/BECTxCVcpv8",
    "https://www.youtube.com/embed/NX_bFoJPTEE",
    "https://www.youtube.com/embed/IqJBnKUXcDI",
    "https://www.youtube.com/embed/HVYPV48qQDI",
    "https://www.youtube.com/embed/d32xw27ScK8",
    "https://www.youtube.com/embed/e1NbKFTnaxI"
  ];

  // Organized media data for better maintainability
  const column1Media = [
    { image: n13 },
    { image: n1 },
    { image: n2 },
    { image: n3 },
    { image: n4 },
    { image: i1, logo: i2 },
    { image: i3, logo: i4 },
    { image: i7, logo: i8, link: "https://hindi.news18.com/news/maharashtra/mumbai-n-a-three-day-tech-fest-in-bombay-iit-bombay-a-robot-with-a-man-made-face-was-in-the-discussion-1620587.html", isExternal: true },
    { image: n15 },
    { image: i13, logo: i14, link: "https://timesofindia.indiatimes.com/entertainment/events/mumbai/mumbaikars-take-part-in-a-cyclothon-at-iit/articleshow/66118169.cms", isExternal: true },
    { image: i15, logo: i12 },
    { image: i16, logo: i17, link: "http://indiaeducationdiary.in/website-theme-launch-iit-bombays-techfest/", isExternal: true },
    { image: i18, logo: i19 },
    { image: i20, logo: i21 },
    { image: i22, logo: i23 },
    { image: i30, logo: i1 }
  ];

  const column2Media = [
    { image: n5 },
    { image: i63, logo: i64 },
    { image: n8 },
    { image: i35, logo: i36 },
    { image: i37, logo: i14 },
    { image: n16 },
    { image: i39, logo: i40 },
    { image: i41, logo: i42 },
    { image: i43, logo: i44, link: "http://www.bollywoodhungama.com/videos/parties-events/launch-of-techfest-initiative-with-yami-gautam/", isExternal: true },
    { image: i45, logo: i46 },
    { image: i47, logo: i48 },
    { image: i49, logo: i50, link: "https://www.thehindu.com/news/cities/mumbai/inequality-a-key-issue-of-our-times/article25753795.ece", isExternal: true },
    { image: i51, logo: i52, link: "https://retail.economictimes.indiatimes.com/news/industry/public-credit-registry-better-for-smes-not-special-norms-viral-acharya/67105185", isExternal: true },
    { image: i53, logo: i54, link: "https://www.cnbctv18.com/economy/public-credit-registry-better-for-smes-not-special-norms-says-viral-acharya-1706051.htm", isExternal: true },
    { image: i55, logo: i56, link: "https://www.msn.com/en-in/news/other/many-economists-believe-poor-take-best-economic-decisions-rbi-deputy-governor/ar-BBR0yXr", isExternal: true },
    { image: i57, logo: i58, link: "https://www.freepressjournal.in/mumbai/iit-b-techfeststudents-now-shift-their-interests-towards-robotics-ai", isExternal: true },
    { image: i59, logo: i60 },
    { image: i62, logo: i60 },
    { image: n21 }
  ];

  const column3Media = [
    { image: n26 },
    { image: n7 },
    { image: i68, logo: i69 },
    { image: n17 },
    { image: i72, logo: i73 },
    { image: i74, logo: i27 },
    { image: i75, logo: i76 },
    { image: n11 },
    { image: n10 },
    { image: i79, logo: i80 },
    { image: i81, logo: i82 },
    { image: i85, logo: i86 },
    { image: n23 }
  ];

  const column4Media = [
    { image: n6 },
    { image: n22 },
    { image: i65, logo: i58 },
    { image: n11 },
    { image: i89, logo: i88 },
    { image: i90, logo: i91, link: "http://indiaeducationdiary.in/student-solar-ambassadors-workshop-150th-birth-anniversary-gandhi-jayanti-2nd-october-2018-1-lakh-students/", isExternal: true },
    { image: i92, logo: i88 },
    { image: i93, logo: i94, link: "https://www.thehillstimes.in/regional/iit-bombay-trains-15000-students-from-assam-under-souls-initiative/", isExternal: true },
    { image: n18 },
    { image: i97, logo: i98, link: "https://www.dailypioneer.com/2018/state-editions/state-level-tech-competition-technorion-held.html", isExternal: true },
    { image: n19 },
    { image: n20 },
    { image: i103, logo: i104 },
    { image: i106, logo: i104 },
    { image: i107, logo: i104 },
    { image: i108, logo: i73 },
    { image: i109, logo: i102 },
    { image: i33, logo: i34 },
    { image: i31, logo: i32 }
  ];

  const renderColumn = (mediaData) => (
    <div className={styles.column}>
      {mediaData.map((item, index) => (
        <MediaCard key={index} {...item} />
      ))}
    </div>
  );

  return (
    <div className={styles.media}>
      <div id="stars" />
      <div id="stars2" />
      <div id="stars3" />
      <div className={styles.mediaFixedBg} />
      
      {/* Print Media Section */}
      <section className={styles.printSection}>
        <div className={styles.container}>
          <div className={styles.printGrid}>
            {renderColumn(column1Media)}
            {renderColumn(column2Media)}
            {renderColumn(column3Media)}
            {renderColumn(column4Media)}
          </div>
        </div>
      </section>

      {/* TV Coverage Section */}
      <section className={styles.tvSection}>
        <div className={styles.container}>
          <h1 className={styles.sectionTitle}>TV Coverage</h1>
          <div className={styles.videoGrid}>
            {iframeSources.map((src, index) => (
              <div key={index} className={styles.videoCard}>
                <iframe 
                  src={src} 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                  className={styles.videoIframe}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Media;