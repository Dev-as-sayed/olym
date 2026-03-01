import ContactFormSection from "@/components/sections/ContactFormSection";
import ContactHero from "@/components/sections/ContactHero";
import ContactInformation from "@/components/sections/ContactInformation";
import CustomerSupportPromise from "@/components/sections/CustomerSupportPromise";
import FAQSection from "@/components/sections/FAQRedirect";
import OrderSupportHelp from "@/components/sections/OrderSupportHelp";
import ShippingReturnsInfo from "@/components/sections/ShippingReturnsInfo";
import SocialMediaConnection from "@/components/sections/SocialMediaConnection";

const page = () => {
  return (
    <div>
      <ContactHero />
      <ContactInformation />
      <ContactFormSection />
      <SocialMediaConnection />
      <FAQSection />
      <OrderSupportHelp />
      <ShippingReturnsInfo />
      <CustomerSupportPromise />
    </div>
  );
};

export default page;
