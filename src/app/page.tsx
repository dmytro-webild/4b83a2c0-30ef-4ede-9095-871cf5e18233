"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import MediaAbout from '@/components/sections/about/MediaAbout';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Award, ChefHat, Facebook, HelpCircle, Instagram, Mail, Sparkles, Star, Utensils } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="compact"
      sizing="mediumLargeSizeMediumTitles"
      background="noise"
      cardStyle="inset"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="glass"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Savora"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Menu", id: "menu" },
            { name: "Reviews", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Reserve Now",            href: "#contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardScroll
          title="Experience Culinary Excellence"
          description="Discover an unforgettable dining journey where tradition meets innovation. Savor handcrafted dishes prepared with the finest ingredients in an elegant atmosphere."
          background={{ variant: "radial-gradient" }}
          tag="Fine Dining"
          tagIcon={Utensils}
          tagAnimation="slide-up"
          buttons={[
            { text: "Make a Reservation", href: "#contact" },
            { text: "View Menu", href: "#menu" }
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/red-brown-restaurant_400718-10.jpg"
          imageAlt="elegant restaurant dining room warm lighting"
        />
      </div>

      <div id="about" data-section="about">
        <MediaAbout
          title="Our Story"
          description="Founded in 2015, Savora has been dedicated to delivering exceptional dining experiences. Our award-winning chefs combine classical techniques with contemporary creativity, sourcing only the finest locally-sourced and imported ingredients to create memorable meals that delight the senses."
          tag="Est. 2015"
          tagIcon={Award}
          tagAnimation="slide-up"
          buttons={[
            { text: "Learn More", href: "#menu" }
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/wedding-hall-interior-design-photo-shooting_114579-2234.jpg"
          imageAlt="contemporary restaurant interior design"
          useInvertedBackground={true}
        />
      </div>

      <div id="menu" data-section="menu">
        <FeatureCardSeven
          title="Our Signature Menu"
          description="Each dish is a masterpiece, carefully crafted to provide an exceptional taste experience. From appetizers to desserts, every course tells a story of flavor and artistry."
          tag="Culinary Creations"
          tagIcon={ChefHat}
          tagAnimation="slide-up"
          features={[
            {
              id: 1,
              title: "Pan-Seared Duck Breast",              description: "Tender duck with cherry gastrique, served with seasonal vegetables and herb jus.",              imageSrc: "http://img.b2bpic.net/free-photo/grilled-chicken-breast-with-potato-greens-spices-sauces-side-view_141793-3740.jpg",              imageAlt: "pan-seared duck breast plated elegantly"
            },
            {
              id: 2,
              title: "Wild Mushroom Risotto",              description: "Creamy arborio rice with porcini, truffle oil, and aged parmesan for an earthy luxury.",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-toast-bread-with-veggies-pasta-tomatoes_23-2148440377.jpg",              imageAlt: "creamy mushroom risotto fine dining"
            },
            {
              id: 3,
              title: "Grilled Atlantic Salmon",              description: "Fresh salmon fillet with lemon beurre blanc, asparagus, and microgreens.",              imageSrc: "http://img.b2bpic.net/free-photo/carpaccio-salmon-white-plate_1203-7387.jpg",              imageAlt: "grilled salmon fillet restaurant plating"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="dining-experience" data-section="dining-experience">
        <ProductCardTwo
          title="Dining Experience"
          description="Choose the perfect dining occasion from our carefully curated experiences, each designed to create lasting memories with exceptional service and ambiance."
          tag="Occasions"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          products={[
            {
              id: "romantic",              brand: "Intimate",              name: "Romantic Dinner",              price: "Special",              rating: 5,
              reviewCount: "328",              imageSrc: "http://img.b2bpic.net/free-photo/christmas-dinner-concept-with-smiling-man_23-2147716295.jpg",              imageAlt: "romantic candlelit dinner table setup"
            },
            {
              id: "business",              brand: "Professional",              name: "Business Lunch",              price: "Special",              rating: 5,
              reviewCount: "156",              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-couple-having-lunch-luxury-restaurant_23-2150598409.jpg",              imageAlt: "business lunch fine dining meeting"
            },
            {
              id: "celebration",              brand: "Festive",              name: "Celebration Dinner",              price: "Special",              rating: 5,
              reviewCount: "214",              imageSrc: "http://img.b2bpic.net/free-photo/three-glasses-with-water-red-peony-stand-table_8353-8979.jpg",              imageAlt: "celebration dinner with champagne service"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTen
          title="Guest Stories"
          description="Our guests speak to the unforgettable experiences they've had at our restaurant. Their words inspire us to continue delivering excellence."
          tag="Reviews"
          tagIcon={Star}
          tagAnimation="slide-up"
          testimonials={[
            {
              id: "1",              title: "Exceptional Excellence",              quote: "Every detail was perfect. The food was exquisite, the service impeccable, and the atmosphere truly romantic. We can't wait to return!",              name: "Margaret Chen",              role: "Food Critic",              imageSrc: "http://img.b2bpic.net/free-photo/shot-beautiful-young-businesswoman-wearing-blue-chiffon-shirt-while-standing-with-folded-arms-black-wall_158595-6868.jpg",              imageAlt: "professional woman food critic portrait"
            },
            {
              id: "2",              title: "A Culinary Masterpiece",              quote: "The chef's creativity shines through every dish. This is more than a restaurant—it's an art gallery where you can taste the passion.",              name: "James Richardson",              role: "Travel Writer",              imageSrc: "http://img.b2bpic.net/free-photo/caucasian-brunette-male-portrait_158595-7921.jpg",              imageAlt: "man travel writer professional portrait"
            },
            {
              id: "3",              title: "Best Anniversary Ever",              quote: "We celebrated our 25th anniversary here. The personalized touches, the wine pairings, everything was absolutely magical.",              name: "Patricia Martinez",              role: "Regular Guest",              imageSrc: "http://img.b2bpic.net/free-photo/happy-mature-woman-smiling-camera_23-2148277930.jpg",              imageAlt: "senior woman smiling portrait happy"
            },
            {
              id: "4",              title: "Outstanding Service",              quote: "The staff anticipated every need before we asked. Combined with world-class cuisine, this is dining perfection.",              name: "David Hoffman",              role: "Business Executive",              imageSrc: "http://img.b2bpic.net/free-photo/people-taking-part-high-protocol-event_23-2150951369.jpg",              imageAlt: "businessman executive professional portrait"
            },
            {
              id: "5",              title: "Memorable Experience",              quote: "From the moment we arrived until we left, we were treated like VIPs. The flavors transported us to culinary bliss.",              name: "Elena Rossi",              role: "Sommelier",              imageSrc: "http://img.b2bpic.net/free-photo/person-s-hand-pouring-wine-glass-woman_23-2147828221.jpg",              imageAlt: "woman sommelier wine professional portrait"
            },
            {
              id: "6",              title: "Worth Every Penny",              quote: "Premium pricing for premium quality. Every course was thoughtfully prepared and beautifully presented.",              name: "Thomas Anderson",              role: "Food Enthusiast",              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-cafe_273609-12697.jpg",              imageAlt: "man food enthusiast passionate portrait"
            }
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Dining Questions"
          description="Get answers to common questions about our restaurant, menus, reservations, and dining experience."
          tag="Help & Info"
          tagIcon={HelpCircle}
          tagAnimation="slide-up"
          faqs={[
            {
              id: "1",              title: "How far in advance should I make a reservation?",              content: "We recommend booking 2-4 weeks in advance for weekend dining and special occasions. However, we often accommodate last-minute reservations subject to availability. Call us directly at (555) 123-4567 for urgent bookings."
            },
            {
              id: "2",              title: "Do you accommodate dietary restrictions?",              content: "Absolutely. We accommodate vegetarian, vegan, gluten-free, and allergy-specific meals. Please mention your dietary needs when making your reservation so our chefs can prepare special dishes."
            },
            {
              id: "3",              title: "What is your dress code?",              content: "Business casual attire is required. Jackets are recommended but not mandatory for gentlemen. We want our guests to feel comfortable while maintaining an elegant atmosphere."
            },
            {
              id: "4",              title: "Do you have a wine list?",              content: "Yes, we feature an extensive wine collection curated by our sommelier. We offer wines from around the world to pair perfectly with our menu. Wine pairings are available upon request."
            },
            {
              id: "5",              title: "Can I host a private event?",              content: "We offer private dining experiences for groups of 10-60 guests. Our event coordinator will work with you to create a customized menu and experience. Contact us for details and availability."
            },
            {
              id: "6",              title: "What are your hours of operation?",              content: "Tuesday - Thursday: 5:00 PM - 10:00 PM | Friday - Saturday: 5:00 PM - 11:00 PM | Sunday: 5:00 PM - 9:00 PM | Closed Mondays. Holiday hours may vary."
            }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/cook-putting-green-lettuce-plate_23-2148040198.jpg"
          imageAlt="chef preparing food kitchen restaurant"
          mediaAnimation="slide-up"
          mediaPosition="right"
          faqsAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Reserve Your Table"
          description="Book your dining experience with us. Fill out the form below and our team will confirm your reservation within 24 hours."
          inputs={[
            { name: "name", type: "text", placeholder: "Your Full Name", required: true },
            { name: "email", type: "email", placeholder: "Your Email Address", required: true },
            { name: "phone", type: "tel", placeholder: "Phone Number", required: true },
            { name: "date", type: "date", placeholder: "Preferred Date", required: true },
            { name: "time", type: "time", placeholder: "Preferred Time", required: true },
            { name: "guests", type: "number", placeholder: "Number of Guests", required: true }
          ]}
          textarea={{
            name: "message",            placeholder: "Special requests or dietary restrictions",            rows: 4,
            required: false
          }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/beautiful-decorated-table-with-pine-leaf_8353-10194.jpg"
          imageAlt="restaurant ambiance soft lighting elegant"
          mediaAnimation="slide-up"
          mediaPosition="left"
          buttonText="Confirm Reservation"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="Savora"
          copyrightText="© 2025 Savora Restaurant. All rights reserved."
          socialLinks={[
            { icon: Facebook, href: "https://facebook.com", ariaLabel: "Visit us on Facebook" },
            { icon: Instagram, href: "https://instagram.com", ariaLabel: "Follow us on Instagram" },
            { icon: Mail, href: "mailto:info@savora.com", ariaLabel: "Email us" }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}