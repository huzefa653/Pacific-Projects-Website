import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import ContactHero from "../components/ContactHero";
import ContactInfo from "../components/ContactInfo";
import GoogleMap from "../components/GoogleMap";
import WhyContactUs from "../components/WhyContactUs";
import ContactCTA from "../components/ContactCTA";

const Contact = () => {
  return (
    <>
      <Navbar />

      <ContactHero />

      <ContactInfo />

      <GoogleMap />

      <WhyContactUs />

      <ContactCTA />

    </>
  );
};

export default Contact;