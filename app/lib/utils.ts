import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type Project = {
  slug: string;
  title: string;
  location: string;
  category: 'Hotels' | 'Education' | 'Healthcare';
  image: string;
  gallery: string[];
  area: string;
  completion: string;
  description: string;
  longDescription: string;
  highlights: string[];
  status: string;
  address: string;
  website?: string;
};

export const projects: Project[] = [
  // {
  //   slug: "stepnova-heritage-palace",
  //   title: "Stepnova Heritage Palace",
  //   location: "Jaipur",
  //   category: "Hotels",
  //   image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80",
  //   area: "5.2 Lakh Sq. Ft.",
  //   completion: "2023",
  //   description: "A 98-key 5-star heritage hotel housed in a restored 19th-century royal palace with modern luxury amenities.",
  //   longDescription: "Stepnova Heritage Palace is our flagship hospitality property. Located in the heart of Jaipur, this meticulously restored palace combines original Rajput architecture with contemporary five-star comforts, featuring 98 elegantly appointed rooms, grand ballrooms, and award-winning dining.",
  //   highlights: ["98 luxury rooms & suites", "Royal banquet halls", "Ayurvedic spa & wellness centre", "Three signature restaurants", "Heritage garden & pool"],
  //   status: "Completed",
  //   address: "Near City Palace, Jaipur, Rajasthan 302002"
  // },
  {
    slug: "hotel-utsav-and-restaurant",
    title: "Hotel Utsav & Restaurant",
    location: "Jaipur",
    category: "Hotels",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&q=80",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80",
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=80",
    ],
    area: "Hotel & Restaurant",
    completion: "2021",
    description: "Budget-friendly hotel and multi-cuisine restaurant near Swami Narayan Mandir, Vaishali Nagar, Jaipur.",
    longDescription: "Hotel Utsav & Restaurant is a comfortable stay-and-dine destination in Vaishali Nagar, Jaipur, located near Swami Narayan Mandir in Vidhyut Nagar-C, Chitrakoot. Ideal for business travelers, families, and tourists, it offers clean rooms with food & room service, an on-site restaurant, and 24-hour front desk support. Rooms are available at value-friendly rates, with easy access to Vaishali Nagar markets, Ajmer Road, and major city attractions.",
    highlights: [
      "Hotel rooms with food & room service",
      "On-site multi-cuisine restaurant",
      "24-hour front desk support",
      "Value-friendly room tariffs",
      "Near Swami Narayan Mandir",
      "Prime Vaishali Nagar location",
      "Ideal for business & leisure stays",
    ],
    status: "Completed",
    address: "Building No. 1-A, Near Swami Narayan Mandir, Vidhyut Nagar-C, Chitrakoot, Vaishali Nagar, Jaipur, Rajasthan 302021",
    website: "https://www.justdial.com/Jaipur/Hotel-Utsav-And-Restaurant-Near-Swami-Narayan-Mandir-Vaishali-Nagar/0141P141STD35654_BZDET",
  },
  {
    slug: "hotel-pearl-heritage",
    title: "Hotel Pearl Heritage",
    location: "Jaipur",
    category: "Hotels",
    image: "https://hotelpearlheritage.in/admin/uploads/banners/6a44a7b37e691_1782884275.jpeg",
    gallery: [
      "https://hotelpearlheritage.in/admin/uploads/banners/6a44a7b37e691_1782884275.jpeg",
      "https://hotelpearlheritage.in/images/about1.jpg",
      "https://hotelpearlheritage.in/images/about2.jpg",
      "https://hotelpearlheritage.in/images/about3.jpg",
      "https://hotelpearlheritage.in/images/about4.jpg",
      "https://hotelpearlheritage.in/admin/uploads/room-gallery/6a38eb24e2038_1782115108.jpg",
      "https://hotelpearlheritage.in/admin/uploads/room-gallery/6a38ece7d58f8_1782115559.jpg",
      "https://hotelpearlheritage.in/admin/uploads/room-gallery/6a38edef9e0e8_1782115823.jpg",
    ],
    area: "Boutique Hotel",
    completion: "2023",
    description: "Comfortable luxury hotel in Mansarovar, Jaipur — ideal for business travelers, families, and tourists.",
    longDescription: "Hotel Pearl Heritage is a welcoming hospitality destination in the heart of Mansarovar, Jaipur. Combining modern amenities with warm Rajasthani hospitality, it offers well-appointed Deluxe, Super Deluxe, and Suite rooms with free WiFi, smart TVs, and air conditioning. Guests enjoy banquet and conference facilities, secure parking, 24×7 support, and a prime location near Pacific Mall, Apex University, major hospitals, Jaipur International Airport (5 km), and the city’s iconic heritage attractions.",
    highlights: [
      "Deluxe, Super Deluxe & Suite rooms",
      "Banquet & conference halls",
      "Free high-speed WiFi & smart TVs",
      "Secure parking & 24×7 guest support",
      "Prime Mansarovar location",
      "Near airport, malls & hospitals",
      "Family-friendly accommodation",
    ],
    status: "Completed",
    address: "Hotel Pearl Heritage, 52, 204, VT Rd, Ward 27, Mansarovar Sector 5, Mansarovar, Jaipur, Rajasthan 302020",
    website: "https://hotelpearlheritage.in/",
  },
  // {
  //   slug: "stepnova-global-academy",
  //   title: "Stepnova Global Academy",
  //   location: "Jaipur",
  //   category: "Education",
  //   image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=80",
  //   area: "4.1 Lakh Sq. Ft.",
  //   completion: "2022",
  //   description: "A premier CBSE & Cambridge international school offering world-class education from Nursery to Grade 12.",
  //   longDescription: "Stepnova Global Academy is one of Rajasthan’s most respected K-12 institutions. Spread across 22 acres, the campus features state-of-the-art classrooms, science and robotics labs, performing arts centre, and extensive sports facilities.",
  //   highlights: ["CBSE + Cambridge curriculum", "Robotics & AI labs", "Olympic-size sports complex", "Boarding facilities", "100% university placement record"],
  //   status: "Completed",
  //   address: "Vaishali Nagar Extension, Jaipur, Rajasthan 302021"
  // },
  // {
  //   slug: "rajasthan-institute-of-excellence",
  //   title: "Rajasthan Institute of Excellence",
  //   location: "Bhilwara",
  //   category: "Education",
  //   image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600&q=80",
  //   area: "2.9 Lakh Sq. Ft.",
  //   completion: "2021",
  //   description: "Modern professional college offering engineering, management and hospitality programs.",
  //   longDescription: "Rajasthan Institute of Excellence (RIE) is a leading higher education campus in Bhilwara. The institute is known for its industry-aligned curriculum, strong placement record, and modern infrastructure including smart classrooms and innovation labs.",
  //   highlights: ["B.Tech, MBA & Hotel Management", "Industry tie-ups with 60+ companies", "Dedicated incubation centre", "Separate boys & girls hostels", "Advanced simulation labs"],
  //   status: "Completed",
  //   address: "RIICO Industrial Area, Bhilwara, Rajasthan 311001"
  // },
  // {
  //   slug: "stepnova-multi-specialty-hospital",
  //   title: "Stepnova Multi-Specialty Hospital",
  //   location: "Jaipur",
  //   category: "Healthcare",
  //   image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1600&q=80",
  //   area: "6.8 Lakh Sq. Ft.",
  //   completion: "2023",
  //   description: "A 350-bed tertiary care hospital with advanced diagnostics, surgery, and critical care facilities.",
  //   longDescription: "Stepnova Multi-Specialty Hospital is a state-of-the-art healthcare destination in Jaipur. Equipped with the latest medical technology, it offers comprehensive services across cardiology, oncology, neurology, orthopedics, and women & child care.",
  //   highlights: ["350 beds including 85 ICU beds", "Advanced cath lab & robotic surgery", "24×7 emergency & trauma centre", "NABL & NABH accredited", "International patient services"],
  //   status: "Completed",
  //   address: "Tonk Road, Jaipur, Rajasthan 302015"
  // },
  // {
  //   slug: "aravalli-wellness-retreat",
  //   title: "Aravalli Wellness & Medical Retreat",
  //   location: "Near Bhilwara",
  //   category: "Healthcare",
  //   image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1600&q=80",
  //   area: "2.4 Lakh Sq. Ft.",
  //   completion: "2024",
  //   description: "An integrated wellness and medical retreat combining modern medicine with traditional healing.",
  //   longDescription: "Aravalli Wellness & Medical Retreat is a unique healthcare destination set in the Aravalli hills. It offers preventive health programs, post-operative recovery, and holistic wellness experiences under expert medical supervision.",
  //   highlights: ["Integrative medicine & Ayurveda", "Post-surgical recovery suites", "Yoga & meditation pavilions", "Diagnostic & wellness packages", "Luxury accommodation for patients"],
  //   status: "Completed",
  //   address: "Aravalli Foothills, Bhilwara, Rajasthan 311025"
  // },
  {
    slug: "Bright-special-school",
    title: "Bright Special School",
    location: "Bhilwara",
    category: "Education",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1600&q=80",
     gallery: [
      "https://plus.unsplash.com/premium_photo-1680807869780-e0876a6f3cd5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2Nob29sfGVufDB8fDB8fHww",
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2Nob29sfGVufDB8fDB8fHww",
      "https://images.unsplash.com/photo-1588075592446-265fd1e6e76f?q=80&w=1472&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      // "https://images.unsplash.com/photo-1542314831-068cd1db6cf9?w=1200&q=80",
      // "https://images.unsplash.com/photo-1510206650488-19d5fec8325f?w=1200&q=80",
      // "https://images.unsplash.com/photo-1562564055-71e051d70d78?w=1200&q=80",
      // "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=80",
    ],
    area: "3.6 Lakh Sq. Ft.",
    completion: "2025",
    description: "Upcoming world-class IB & Cambridge school with sustainable campus design in Bhilwara.",
    longDescription: "Bright Special School is being developed in Bhilwara with a strong focus on sustainability, experiential learning, and world-class student experiences.",
    highlights: ["IB & Cambridge curriculum", "Green building design", "Performing arts & innovation hub", "Extensive sports facilities", "Teacher-student ratio 1:10"],
    status: "Under Construction",
    address: "A-1127, Sector A, Bapu Nagar, Bhilwara, Rajasthan 311001"
  },
  {
    slug: "stepnova-publicity",
    title: "Stepnova Publicity",
    location: "Bhilwara",
    category: "Healthcare",
    image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=1600&q=80",
     gallery: [
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=1200&q=80",
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&q=80",
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1200&q=80",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80",
      "https://images.unsplash.com/photo-1496317899792-9d7dbcd928a1?w=1200&q=80",
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&q=80",
      "https://images.unsplash.com/photo-1497493292307-31c376b6e479?w=1200&q=80",
    ],
    area: "1.9 Lakh Sq. Ft.",
    completion: "2024",
    description: "Stepnova Publicity is coming soon in Bhilwara.",
    longDescription: "Stepnova Publicity will launch soon in Bhilwara, bringing dedicated promotion and communication support for the Stepnova portfolio.",
    highlights: ["Two state-of-the-art cath labs", "Dedicated cardiac ICU", "Preventive cardiology programs", "Clinical research wing", "24×7 cardiac emergency"],
    status: "Coming Soon",
    address: "Gandhi Nagar, Bhilwara, Rajasthan 311001"
  },
  {
    slug: "bright-steps-child-development-centre",
    title: "Bright Steps Child Development Centre",
    location: "Bhilwara",
    category: "Healthcare",
    image: "https://brightstepschilddevelopmentcentre.com/assets/img/hero/hero-slide-1.webp",
    gallery: [
      "https://brightstepschilddevelopmentcentre.com/assets/img/gallery/gallery-1.webp",
      "https://brightstepschilddevelopmentcentre.com/assets/img/gallery/gallery-2.webp",
      "https://brightstepschilddevelopmentcentre.com/assets/img/gallery/gallery-3.webp",
      "https://brightstepschilddevelopmentcentre.com/assets/img/gallery/gallery-4.webp",
      "https://brightstepschilddevelopmentcentre.com/assets/img/gallery/gallery-5.webp",
      "https://brightstepschilddevelopmentcentre.com/assets/img/gallery/gallery-6.webp",
      "https://brightstepschilddevelopmentcentre.com/assets/img/gallery/gallery-7.webp",
      "https://brightstepschilddevelopmentcentre.com/assets/img/gallery/gallery-8.webp",
      "https://brightstepschilddevelopmentcentre.com/assets/img/services/01.jpg",
      "https://brightstepschilddevelopmentcentre.com/assets/img/services/02.jpg",
      "https://brightstepschilddevelopmentcentre.com/assets/img/about/about-img-1.webp",
      "https://brightstepschilddevelopmentcentre.com/assets/img/hero/hero-slide-1.webp",
    ],
    area: "Therapy Centre",
    completion: "2022",
    description: "Child development & speech therapy clinic offering occupational therapy, ABA, psychology, and early intervention services.",
    longDescription: "Bright Steps Child Development & Speech Therapy Centre is a specialized healthcare facility in Bhilwara dedicated to nurturing every child’s potential through compassionate, evidence-based therapies. The centre provides comprehensive support for speech, language, behavioural, and developmental challenges in a safe, child-friendly environment — with individualized therapy plans, early intervention, tele-rehab, and a team of experienced therapists. Serving 100+ new clients every month with 4+ years of trusted care.",
    highlights: [
      "Speech & language therapy",
      "Occupational therapy & sensory integration",
      "ABA therapy for autism & ADHD",
      "Child psychology & behavioural support",
      "Early intervention & special education",
      "Learning disability & developmental delay care",
      "Tele-rehab & free consultation",
    ],
    status: "Completed",
    address: "A-1127, Sector A, Bapu Nagar, Bhilwara, Rajasthan 311001",
    website: "https://brightstepschilddevelopmentcentre.com/",
  },
];

export const businesses = [
  {
    title: "Hotels & Hospitality",
    icon: "Building2",
    description: "Operating premium hotels and heritage resorts that deliver exceptional guest experiences rooted in Rajasthan’s rich culture.",
    highlights: ["3-Star Heritage Hotels", "Business & Leisure Resorts", "Wellness Hospitality"],
    link: "/projects?category=Hotels",
  },
  {
    title: "Education",
    icon: "GraduationCap",
    description: "Building world-class schools and professional institutions that nurture future leaders with academic excellence and values.",
    highlights: ["K-12 International Schools", "Professional Colleges", "Skill Development Programs"],
    link: "/projects?category=Education",
  },
  {
    title: "Healthcare",
    icon: "Heart",
    description: "Developing modern hospitals, specialty centres, child development clinics and wellness retreats focused on accessible, high-quality healthcare.",
    highlights: ["Multi-Specialty Hospitals", "Child Development Centres", "Cardiac & Wellness Centres"],
    link: "/projects?category=Healthcare",
  },
];

export const socialLinks = {
  instagram: "https://www.instagram.com/kailashchoudhary_21",
  facebook: "https://www.facebook.com/share/1bLpXDh1HF/",
  x: "https://x.com/kailash_khimsar",
  linkedin: "https://www.linkedin.com/in/kailash-choudhary-09b758354",
};

/** Canonical office addresses — keep Footer, Home, Contact in sync */
export const offices = [
  {
    city: "Bhilwara",
    label: "Bhilwara Headquarters",
    shortLabel: "HEADQUARTERS",
    lines: ["A-1127, Sector A, Bapu Nagar, Bhilwara", "Rajasthan – 311001"],
    phone: "+91 95880 93005",
    phoneHref: "tel:+919588093005",
    hours: "Mon – Sat, 10:00 AM – 6:30 PM",
  },
  {
    city: "Jaipur",
    label: "Jaipur Office",
    shortLabel: "CORPORATE OFFICE",
    lines: [
      "Hotel Pearl Heritage, 52, 204, VT Rd,",
      "Ward 27, Mansarovar Sector 5,",
      "Mansarovar, Jaipur, Rajasthan 302020",
    ],
    phone: "+91 95880 93005",
    phoneHref: "tel:+919588093005",
    hours: "Mon – Fri, 9:30 AM – 6:00 PM",
  },
];

export const contactEmail = "ayushrs7023@gmail.com";

export const leadership = [
  {
    name: "Mr. Kailash Choudhary",
    role: "Founder & Managing Director",
    bio: "Visionary entrepreneur leading Stepnova’s hospitality and healthcare ventures across Rajasthan. Driving growth through Hotel Pearl Heritage, Hotel Utsav & Restaurant, Bright Steps Child Development Centre, and more.",
    image: "https://scontent.fjai10-1.fna.fbcdn.net/v/t39.30808-1/595327176_2995793234141590_6074110182687508163_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1080&ctp=s100x100&_nc_cat=105&ccb=1-7&_nc_sid=e99d92&_nc_ohc=EDocY9KL2GsQ7kNvwFbr3qe&_nc_oc=AdrIQMUABtDUuZ-bDMCeWjvjCv-FDJAXfdEVABeHekrBuErfg2nPhndiiMp6xo2K82g&_nc_zt=24&_nc_ht=scontent.fjai10-1.fna&_nc_gid=HlNjSyi_dmKQssh-E2zYeQ&_nc_ss=7b289&oh=00_AQDJ1ZB22GEwJBahKFjTqRuoy5tGfrnqf8KCYuKGYkC87A&oe=6A5D0D55",
    socials: socialLinks,
  },
];
