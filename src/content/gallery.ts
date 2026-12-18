import propertyLogistics from "@/assets/gallery/brand/property-logistics-co.webp";
import rinsehq from "@/assets/gallery/brand/rinsehq.webp";
import assessment360 from "@/assets/gallery/graphic/assessment360.webp";
import chainSavvy from "@/assets/gallery/graphic/chain-savvy.webp";
import exceliaStudio from "@/assets/gallery/graphic/excelia-studio.webp";
import propatizeLaunch from "@/assets/gallery/graphic/propatize-launch.webp";
import speakUpAcademy from "@/assets/gallery/graphic/speak-up-academy.webp";
import webMasterclass from "@/assets/gallery/graphic/web-masterclass.webp";
import moniedrop from "@/assets/gallery/product/moniedrop.webp";
import yallaRide from "@/assets/gallery/product/yalla-ride.webp";
import aremu from "@/assets/gallery/websites/aremu.webp";
import hearthub from "@/assets/gallery/websites/hearthub.webp";
import inkTribe from "@/assets/gallery/websites/ink-tribe.webp";
import nativeAcademy from "@/assets/gallery/websites/native-academy.webp";
import positivus from "@/assets/gallery/websites/positivus.webp";
import reydoniTech from "@/assets/gallery/websites/reydoni-tech.webp";
import type { GallerySection } from "./types";

/**
 * The More page: work shown as images only, without a case study.
 *
 * To add a piece:
 *  1. Put the image in src/assets/gallery/<product|brand|graphic|websites>/
 *  2. Import it here:  import hearthub from "@/assets/gallery/websites/hearthub.webp";
 *  3. Add it to a section's `items`:
 *       { title: "Hearthub", image: hearthub, alt: "Hearthub homepage", href: "https://…" }
 *
 * Image sizes are read from the files, so any shape works. Sections with
 * `crop: true` trim images to 7:5 so titles line up; use `focus` on an item to
 * choose which part stays visible.
 * Sections without items show placeholders in `npm run dev` and are left out of
 * the live site. Until there is at least one item, the live site has no More
 * link and /more is a 404.
 */
export const gallery: GallerySection[] = [
  {
    id: "product",
    title: "Product design",
    crop: true,
    items: [
      {
        title: "Yalla Ride",
        note: "Ride-booking app",
        image: yallaRide,
        alt: "Yalla Ride on two phones: the home screen with rides, deliveries and offers, and a map for confirming pickup and destination",
      },
      {
        title: "Moniedrop",
        note: "Group savings app",
        image: moniedrop,
        alt: "Moniedrop home screen held in a hand: money score, payout limit and circles for money, vehicles and homes",
      },
    ],
  },
  {
    id: "brand",
    title: "Brand design",
    crop: true,
    items: [
      {
        title: "Rinsehq",
        note: "Laundry delivery service",
        image: rinsehq,
        focus: "50% 75%",
        alt: "Rinsehq branded T-shirts in light blue and dark teal, with the logo and the line “Laundry and Delivery made easy”",
      },
      {
        title: "Property Logistics Co.",
        note: "Property management services",
        image: propertyLogistics,
        focus: "60% 50%",
        alt: "Front and back of Property Logistics Co. business cards, with a navy and gold geometric logo",
      },
    ],
  },
  {
    id: "graphic",
    title: "Graphic design",
    columns: 3,
    items: [
      { image: assessment360, alt: "Assessment360 social post: “Do you need support for your thesis, dissertation, assessment”" },
      { image: webMasterclass, alt: "Exceilia Web Academy social post for a free 3-day web design and development masterclass" },
      { image: propatizeLaunch, alt: "Propatize “Launching soon” social post for its property management software" },
      { image: speakUpAcademy, alt: "Speak Up Academy NG social post: “Do you also want to breed a great public speaker?”" },
      { image: chainSavvy, alt: "The Chain Savvy social post: “The difference between coins and tokens”" },
      { image: exceliaStudio, alt: "Excelia Studio social post: “Your website shouldn’t just exist. It should work.”" },
    ],
  },
  {
    id: "websites",
    title: "Website design",
    crop: true,
    items: [
      {
        title: "Native Academy",
        note: "Native language classes for children abroad",
        image: nativeAcademy,
        href: "https://www.nativeacada.com/",
        alt: "Native Academy homepage on a laptop: “Native Languages Flourishing in Foreign Lands”",
      },
      {
        title: "The Ink Tribe",
        note: "Community for writers and brands",
        image: inkTribe,
        href: "https://www.theinktribecommunity.com/",
        alt: "The Ink Tribe homepage on a laptop: “Creative ecosystem for writers and brands”",
      },
      {
        title: "Reydoni Tech",
        note: "Online gadget store",
        image: reydoniTech,
        href: "https://reydoni-tech.vercel.app/",
        alt: "Reydoni Tech store homepage on a laptop: “Gadgets that pull their weight”",
      },
      {
        title: "Hearthub",
        note: "Therapy and mental health support",
        image: hearthub,
        href: "https://www.hearthubsolutions.org/",
        alt: "Hearthub homepage on a laptop: “Empowering Your Journey to Wellness”",
      },
      {
        title: "Aremu",
        note: "Portfolio for a computational linguist",
        image: aremu,
        focus: "59% 50%",
        href: "https://aremuanuoluwapo.com/",
        alt: "Aremu’s portfolio website on a desktop screen, a laptop and a phone",
      },
      {
        title: "Positivus",
        note: "Digital marketing agency",
        image: positivus,
        href: "https://positivusagency.framer.website/",
        alt: "Positivus homepage on a laptop: “Navigating the digital landscape for success”",
      },
    ],
  },
];

const showPlaceholders = process.env.NODE_ENV === "development";

/** Sections to render: those with work in them, plus empty ones in development. */
export const visibleGallery = gallery.filter((s) => s.items.length > 0 || showPlaceholders);

export const hasGallery = visibleGallery.length > 0;
