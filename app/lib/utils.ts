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
  area: string;
  completion: string;
  description: string;
  longDescription: string;
  highlights: string[];
  status: string;
  address: string;
};

export const projects: Project[] = [
  {
    slug: "stepnova-heritage-palace",
    title: "Stepnova Heritage Palace",
    location: "Jaipur",
    category: "Hotels",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80",
    area: "5.2 Lakh Sq. Ft.",
    completion: "2023",
    description: "A 98-key 5-star heritage hotel housed in a restored 19th-century royal palace with modern luxury amenities.",
    longDescription: "Stepnova Heritage Palace is our flagship hospitality property. Located in the heart of Jaipur, this meticulously restored palace combines original Rajput architecture with contemporary five-star comforts, featuring 98 elegantly appointed rooms, grand ballrooms, and award-winning dining.",
    highlights: ["98 luxury rooms & suites", "Royal banquet halls", "Ayurvedic spa & wellness centre", "Three signature restaurants", "Heritage garden & pool"],
    status: "Completed",
    address: "Near City Palace, Jaipur, Rajasthan 302002"
  },
  {
    slug: "aravalli-grand-hotel",
    title: "Aravalli Grand Hotel",
    location: "Bhilwara",
    category: "Hotels",
    image: "https://images.unsplash.com/photo-1542314831-068cd1db6cf9?w=1600&q=80",
    area: "3.8 Lakh Sq. Ft.",
    completion: "2024",
    description: "Premium 120-room business and leisure hotel with conference facilities in the heart of Bhilwara.",
    longDescription: "The Aravalli Grand is Stepnova’s flagship hotel in Bhilwara. Designed for both corporate travelers and leisure guests, it offers modern rooms, expansive meeting spaces, and a rooftop restaurant with panoramic city and hill views.",
    highlights: ["120 well-appointed rooms", "Large convention centre", "Rooftop fine dining", "Business lounge", "Temperature-controlled pool"],
    status: "Completed",
    address: "Pur Road, Bhilwara, Rajasthan 311001"
  },
  {
    slug: "stepnova-global-academy",
    title: "Stepnova Global Academy",
    location: "Jaipur",
    category: "Education",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=80",
    area: "4.1 Lakh Sq. Ft.",
    completion: "2022",
    description: "A premier CBSE & Cambridge international school offering world-class education from Nursery to Grade 12.",
    longDescription: "Stepnova Global Academy is one of Rajasthan’s most respected K-12 institutions. Spread across 22 acres, the campus features state-of-the-art classrooms, science and robotics labs, performing arts centre, and extensive sports facilities.",
    highlights: ["CBSE + Cambridge curriculum", "Robotics & AI labs", "Olympic-size sports complex", "Boarding facilities", "100% university placement record"],
    status: "Completed",
    address: "Vaishali Nagar Extension, Jaipur, Rajasthan 302021"
  },
  {
    slug: "rajasthan-institute-of-excellence",
    title: "Rajasthan Institute of Excellence",
    location: "Bhilwara",
    category: "Education",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600&q=80",
    area: "2.9 Lakh Sq. Ft.",
    completion: "2021",
    description: "Modern professional college offering engineering, management and hospitality programs.",
    longDescription: "Rajasthan Institute of Excellence (RIE) is a leading higher education campus in Bhilwara. The institute is known for its industry-aligned curriculum, strong placement record, and modern infrastructure including smart classrooms and innovation labs.",
    highlights: ["B.Tech, MBA & Hotel Management", "Industry tie-ups with 60+ companies", "Dedicated incubation centre", "Separate boys & girls hostels", "Advanced simulation labs"],
    status: "Completed",
    address: "RIICO Industrial Area, Bhilwara, Rajasthan 311001"
  },
  {
    slug: "stepnova-multi-specialty-hospital",
    title: "Stepnova Multi-Specialty Hospital",
    location: "Jaipur",
    category: "Healthcare",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1600&q=80",
    area: "6.8 Lakh Sq. Ft.",
    completion: "2023",
    description: "A 350-bed tertiary care hospital with advanced diagnostics, surgery, and critical care facilities.",
    longDescription: "Stepnova Multi-Specialty Hospital is a state-of-the-art healthcare destination in Jaipur. Equipped with the latest medical technology, it offers comprehensive services across cardiology, oncology, neurology, orthopedics, and women & child care.",
    highlights: ["350 beds including 85 ICU beds", "Advanced cath lab & robotic surgery", "24×7 emergency & trauma centre", "NABL & NABH accredited", "International patient services"],
    status: "Completed",
    address: "Tonk Road, Jaipur, Rajasthan 302015"
  },
  {
    slug: "aravalli-wellness-retreat",
    title: "Aravalli Wellness & Medical Retreat",
    location: "Near Bhilwara",
    category: "Healthcare",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1600&q=80",
    area: "2.4 Lakh Sq. Ft.",
    completion: "2024",
    description: "An integrated wellness and medical retreat combining modern medicine with traditional healing.",
    longDescription: "Aravalli Wellness & Medical Retreat is a unique healthcare destination set in the Aravalli hills. It offers preventive health programs, post-operative recovery, and holistic wellness experiences under expert medical supervision.",
    highlights: ["Integrative medicine & Ayurveda", "Post-surgical recovery suites", "Yoga & meditation pavilions", "Diagnostic & wellness packages", "Luxury accommodation for patients"],
    status: "Completed",
    address: "Aravalli Foothills, Bhilwara, Rajasthan 311025"
  },
  {
    slug: "stepnova-international-school",
    title: "Stepnova International School",
    location: "Jaipur",
    category: "Education",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1600&q=80",
    area: "3.6 Lakh Sq. Ft.",
    completion: "2025",
    description: "Upcoming world-class IB & Cambridge school with sustainable campus design.",
    longDescription: "Stepnova International School will be Jaipur’s premier international curriculum school. The campus is being developed with a strong focus on sustainability, experiential learning, and global exposure for students.",
    highlights: ["IB & Cambridge curriculum", "Green building design", "Performing arts & innovation hub", "Extensive sports facilities", "Teacher-student ratio 1:10"],
    status: "Under Construction",
    address: "Near Mansarovar, Jaipur, Rajasthan 302020"
  },
  {
    slug: "stepnova-heart-institute",
    title: "Stepnova Heart & Research Institute",
    location: "Bhilwara",
    category: "Healthcare",
    image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1600&q=80",
    area: "1.9 Lakh Sq. Ft.",
    completion: "2024",
    description: "Specialized cardiac care centre with advanced interventional cardiology and research facilities.",
    longDescription: "Stepnova Heart & Research Institute brings world-class cardiac care to the people of Rajasthan. The centre is equipped with the latest cath labs and offers comprehensive heart care from prevention to complex surgeries.",
    highlights: ["Two state-of-the-art cath labs", "Dedicated cardiac ICU", "Preventive cardiology programs", "Clinical research wing", "24×7 cardiac emergency"],
    status: "Completed",
    address: "Gandhi Nagar, Bhilwara, Rajasthan 311001"
  },
];

export const businesses = [
  {
    title: "Hotels & Hospitality",
    icon: "Building2",
    description: "Operating premium hotels and heritage resorts that deliver exceptional guest experiences rooted in Rajasthan’s rich culture.",
    highlights: ["5-Star Heritage Hotels", "Business & Leisure Resorts", "Wellness Hospitality"],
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
    description: "Developing modern hospitals, specialty centres and wellness retreats focused on accessible, high-quality healthcare.",
    highlights: ["Multi-Specialty Hospitals", "Cardiac & Wellness Centres", "Medical Retreats"],
    link: "/projects?category=Healthcare",
  },
];

export const leadership = [
  {
    name: "Mr. Vikram Rathore",
    role: "Chairman & Managing Director",
    bio: "A third-generation industrialist with over 32 years across hospitality, education and healthcare. Visionary behind Stepnova's mission to build institutions of lasting value in Rajasthan.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
  },
  {
    name: "Ms. Ananya Shekhawat",
    role: "Director – Hotels & Hospitality",
    bio: "Former hospitality leader with stints at leading global chains. Oversees Stepnova's portfolio of premium hotels and heritage resorts across Rajasthan.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=80",
  },
  {
    name: "Dr. Rohan Malhotra",
    role: "Director – Education",
    bio: "Former Dean at a leading national university. Leads Stepnova’s education vertical with a focus on academic excellence and future-ready learning.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&q=80",
  },
  {
    name: "Dr. Priya Mehta",
    role: "Director – Healthcare",
    bio: "Renowned healthcare administrator and former Medical Director. Oversees development and operations of Stepnova’s hospitals and wellness centres.",
    image: "https://images.unsplash.com/photo-1580489944761-15aa2f4d7a88?w=800&q=80",
  },
  {
    name: "Mr. Devendra Singh",
    role: "Director – Projects & Operations",
    bio: "Civil engineer with 25+ years experience. Responsible for timely delivery and quality of all Stepnova hotels, schools and hospitals.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80",
  },
];
