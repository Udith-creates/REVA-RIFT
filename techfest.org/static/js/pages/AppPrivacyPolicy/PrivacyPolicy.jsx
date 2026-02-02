import React from "react";
import styles from "./PrivacyPolicy.module.css";

export default function PrivacyPolicy() {
  return (
    <div className={styles.pageWrapper}>
      <div className={styles.gridBackground}></div>

      <div className={styles.contentCard}>
        <h1 className={styles.title}>Legal & Privacy</h1>

        <SectionTitle text="Privacy Policy" />
        <Para text="Techfest, IIT Bombay built the Techfest app as a Free app. This SERVICE is provided by Techfest, IIT Bombay at no cost and is intended for use as is." />
        <Para text="This page is used to inform visitors regarding our policies with the collection, use, and disclosure of Personal Information if anyone decided to use our Service." />
        <Para text="If you choose to use our Service, then you agree to the collection and use of information in relation to this policy. The Personal Information that we collect is used for providing and improving the Service. We will not use or share your information with anyone except as described in this Privacy Policy." />
        <Para text="The terms used in this Privacy Policy have the same meanings as in our Terms and Conditions, which are accessible at Techfest unless otherwise defined in this Privacy Policy." />

        <SectionTitle text="Information Collection and Use" />
        <Para text="For a better experience, while using our Service, we may require you to provide us with certain personally identifiable information, including but not limited to Email. The information that we request will be retained by us and used as described in this privacy policy. The app does use third-party services that may collect information used to identify you." />
        <Para text="Firebase Crashlytics" />

        <SectionTitle text="Log Data" />
        <Para text="We want to inform you that whenever you use our Service, in a case of an error in the app we collect data and information on your phone called Log Data." />

        <SectionTitle text="Cookies" />
        <Para text="This Service does not use cookies explicitly. However, third-party code and libraries may use them to improve their services." />

        <SectionTitle text="Service Providers" />
        <Para text="We may employ third-party companies for tasks such as app analysis and service facilitation, and they may access your information only to perform these tasks." />

        <SectionTitle text="Security" />
        <Para text="We value your trust but no method of data transmission over the internet is 100% secure." />

        <SectionTitle text="Links to Other Sites" />
        <Para text="This Service may contain links to external sites. We strongly advise reviewing their privacy policies as we do not control them." />

        <SectionTitle text="Children's Privacy" />
        <Para text="We do not knowingly collect data from children under 13. If such data exists, it will be deleted immediately." />

        <SectionTitle text="Changes to Privacy Policy" />
        <Para text="We may update this policy occasionally. Revisit this page for updates." />

        <Para text="This policy is effective as of 2025-12-21" />

        <SectionTitle text="Contact Us" />
        <Para text="If you have any questions, contact us at ganesh@techfest.org" />

        <div className={styles.footerSpace} />
      </div>
    </div>
  );
}

function SectionTitle({ text }) {
  return <h2 className={styles.sectionTitle}>{text}</h2>;
}

function Para({ text }) {
  return <p className={styles.para}>{text}</p>;
}
