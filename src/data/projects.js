import {
  CheckCircle2,
  Hammer,
  Clock3,
} from "lucide-react";

import hakimiHeights from "../assets/hakimi-heights.png";
import pacificTower from "../assets/pacific-tower.png";
import pacificResidency from "../assets/pacific-residency.png";
import hakimiCover from "../assets/Hakimi Heights/Hakimi-Heights-Cover.jpeg";
import hakimi1 from "../assets/Hakimi Heights/hakimi1.jpeg";
import hakimi2 from "../assets/Hakimi Heights/hakimi2.jpeg";
import hakimi3 from "../assets/Hakimi Heights/hakimi3.jpeg";
import hakimi4 from "../assets/Hakimi Heights/hakimi4.jpeg";
import hakimi5 from "../assets/Hakimi Heights/hakimi5.jpeg";
import hakimi6 from "../assets/Hakimi Heights/hakimi6.jpeg";
import hakimi7 from "../assets/Hakimi Heights/hakimi7.jpeg";
import hakimi8 from "../assets/Hakimi Heights/hakimi8.jpeg";
import hakimi9 from "../assets/Hakimi Heights/hakimi9.jpeg";
import hakimi10 from "../assets/Hakimi Heights/hakimi10.jpeg";
import hakimi11 from "../assets/Hakimi Heights/hakimi11.jpeg";
import hakimi12 from "../assets/Hakimi Heights/hakimi12.jpeg";
import hakimi13 from "../assets/Hakimi Heights/hakimi13.jpeg";
import hakimi14 from "../assets/Hakimi Heights/hakimi14.jpeg";
import hakimi15 from "../assets/Hakimi Heights/hakimi15.jpeg";
import hakimi16 from "../assets/Hakimi Heights/hakimi16.jpeg";
import hakimi17 from "../assets/Hakimi Heights/hakimi17.jpeg";
import hakimi18 from "../assets/Hakimi Heights/hakimi18.jpeg";
import hakimi19 from "../assets/Hakimi Heights/hakimi19.jpeg";
import pacific1 from "../assets/Pacific Tower/pacific1.jpeg";
import pacific2 from "../assets/Pacific Tower/pacific2.jpeg";
import pacific3 from "../assets/Pacific Tower/pacific3.jpeg";
import pacific4 from "../assets/Pacific Tower/pacific4.jpeg";
import pacific5 from "../assets/Pacific Tower/pacific5.jpeg";
import pacific6 from "../assets/Pacific Tower/pacific6.jpeg";
import pacific7 from "../assets/Pacific Tower/pacific7.jpeg";
import pacific8 from "../assets/Pacific Tower/pacific8.jpeg";

const projects = [
  {
    id: 1,

    slug: "hakimi-heights",

    title: "Hakimi Heights",

    status: "Completed",

    type: "Residential Building",

    location: "Nagpur, Maharashtra",

    year: "2024",

    coverImage: hakimiCover,

    gallery: [
      hakimi1,
      hakimi2,
      hakimi3,
      hakimi4,
      hakimi5,
      hakimi6,
      hakimi7,
      hakimi8,
      hakimi9,
      hakimi10,
      hakimi11,
      hakimi12,
      hakimi13,
      hakimi14,
      hakimi15,
      hakimi16,
      hakimi17,
      hakimi18,
      hakimi19,
    ],

    icon: CheckCircle2,

    statusColor: "text-green-400",

    borderColor: "border-green-500/30",

    buttonText: "View Gallery",

    description:
      "Hakimi Heights is a premium residential development built with modern architecture, elegant planning and superior construction quality. Designed for comfortable urban living, the project combines thoughtful layouts with premium materials and exceptional craftsmanship.",

    features: [
      "Premium Construction",
      "Earthquake Resistant",
      "Modern Elevation",
      "Premium Finishes",
      "Ample Parking",
      "Quality Materials",
    ],
  },

  {
    id: 2,

    slug: "pacific-tower",

    title: "Pacific Tower",

    status: "Ongoing",

    type: "Residential Tower",

    location: "Nagpur, Maharashtra",

    year: "Under Construction",

    coverImage: pacificTower,

    gallery: [
      pacific1,
      pacific2,
      pacific3,
      pacific4,
      pacific5,
      pacific6,
      pacific7,
      pacific8,
    ],

    icon: Hammer,

    statusColor: "text-[#D4AF37]",

    borderColor: "border-[#D4AF37]/30",

    buttonText: "View Progress",

    description:
      "Pacific Tower is an ongoing premium residential development featuring contemporary architecture, luxury specifications and meticulously engineered construction. It reflects Pacific Projects' commitment to quality and timely execution.",

    features: [
      "Luxury Apartments",
      "Modern Architecture",
      "Premium Amenities",
      "Strong RCC Structure",
      "Timely Delivery",
      "Quality Construction",
    ],
  },

  {
    id: 3,

    slug: "pacific-residency",

    title: "Pacific Residency",

    status: "Upcoming",

    type: "Luxury Residences",

    location: "Nagpur, Maharashtra",

    year: "Launching Soon",

    coverImage: pacificResidency,

    gallery: [
      pacificResidency,
      pacificResidency,
      pacificResidency,
      pacificResidency,
      pacificResidency,
      pacificResidency,
      pacificResidency,
      pacificResidency,
      pacificResidency,
      pacificResidency,
    ],

    icon: Clock3,

    statusColor: "text-sky-400",

    borderColor: "border-sky-500/30",

    buttonText: "Coming Soon",

    description:
      "Pacific Residency is our upcoming luxury residential project that will redefine premium living with thoughtfully designed homes, elegant architecture and world-class construction standards.",

    features: [
      "Luxury Living",
      "Premium Planning",
      "Excellent Connectivity",
      "Modern Design",
      "High Investment Potential",
      "Premium Amenities",
    ],
  },
];

export default projects;