import blogPosts from "../jsonFiles/Blog.json";
import australiaCountry from "../jsonFiles/AustraliaCountry.json";
import canadaCountry from "../jsonFiles/CanadaCountry.json";
import ukCountry from "../jsonFiles/Uk.json";
import newZealandCountry from "../jsonFiles/NewZealandCountry.json";
import europeCountry from "../jsonFiles/EuropeCountry.json";
import usCountry from "../jsonFiles/UsCountry.json";
import australiaUniversities from "../jsonFiles/UniversityList/Australia.json";
import canadaUniversities from "../jsonFiles/UniversityList/Canada.json";
import ukUniversities from "../jsonFiles/UniversityList/UK.json";
import europeUniversities from "../jsonFiles/UniversityList/Europian.json";
import newZealandUniversities from "../jsonFiles/UniversityList/NewZealand.json";
import usUniversities from "../jsonFiles/UniversityList/USA.json";
import australiaCourses from "../jsonFiles/AuCourse.json";
import canadaCourses from "../jsonFiles/UkCourse.json";
import ukCourses from "../jsonFiles/UkCourse.json";
import newZealandCourses from "../jsonFiles/NzCourse.json";
import europeCourses from "../jsonFiles/AuCourse.json";
import usCourses from "../jsonFiles/AuCourse.json";
import courseCatalog from "../jsonFiles/course/CoursesCountryWise.json";
import faqData from "../jsonFiles/FAQS/FAQS.json";
import universityLogos from "../jsonFiles/universityLogos.json";
import trendingCourses from "../jsonFiles/TrendingCourses.json";
import consultationQuestions from "../jsonFiles/consultationQuestions.json";

const makeStudyPage = ({ country, universities, courses, courseData, key, bannerImage }) => ({
  labels: {
    overview: "Overview of",
    whyStudy: "Why Study in",
    universityHeading: "Explore Top Universities In",
    coursesHeading: "Discover Courses in",
    viewDetails: "View Details",
    faqHeading: "Frequently Asked Questions",
    planningTitle: "Plan your study in",
    tabs: { study: "Study & Eligibility", costs: "Fees & Scholarships", future: "Visa & Work" },
  },
  data: {
    bannerImage,
    country,
    universities,
    courses,
    courseData,
    faqs: faqData.find((entry) => entry.country.toLowerCase() === key),
  },
});

export const CMS_DEFAULTS = {
  site: {
    header: {
      logoLight: "/assets/Logo/PP-2.png",
      logoDark: "/assets/Logo/PANGEA_PATHWAYS.png",
      homeLabel: "Home",
      destinationsLabel: "Destinations",
      universitiesLabel: "Universities",
      pteLabel: "PTE",
      blogsLabel: "Blogs",
      contactLabel: "Contact Us",
      courseLabel: "Course",
      consultationLabel: "Free Consultation",
      destinations: [
        { name: "Australia", path: "/study/australia" },
        { name: "New Zealand", path: "/study/new-zealand" },
        { name: "United Kingdom", path: "/study/uk" },
        { name: "Europe", path: "/study/europe" },
        { name: "Canada", path: "/study/canada" },
        { name: "USA", path: "/study/united-states" },
      ],
    },
    footer: {
      brandName: "Pangaea Pathways",
      description: "Guidance for university admissions, studying abroad and preparing student visa documents.",
      exploreHeading: "Explore",
      exploreLinks: {
        home: { label: "Home", path: "/" },
        about: { label: "About us", path: "/about-us" },
        blogs: { label: "Blogs", path: "/blogs" },
        contact: { label: "Contact us", path: "/contact" },
      },
      servicesHeading: "Student services",
      serviceLinks: {
        universities: { label: "Partner universities", path: "/partnered-universities" },
        courses: { label: "Find a course", path: "/course" },
        pte: { label: "PTE preparation", path: "/pte" },
        counselling: { label: "Free counselling", path: "/free-counselling" },
      },
      contactHeading: "Contact",
      instagramLabel: "Instagram",
      privacyPath: "/privacy-policy",
      termsPath: "/terms",
      logoLight: "/assets/Logo/PP-2.png",
      logoDark: "/assets/Logo/PANGEA_PATHWAYS.png",
      documentationLabel: "Documentation",
      documentationUrl: "#",
      supportLabel: "Support",
      supportUrl: "#",
      statusLabel: "Status",
      statusUrl: "#",
      instagramUrl: "https://www.instagram.com/pangaea_pathways/",
      telegramUrl: "#",
      linkedinUrl: "#",
      copyright: "© {year} Pangaea Pathways",
      termsLabel: "Terms and Conditions",
      privacyLabel: "Privacy Policy",
    },
  },
  home: {
    studentReviews: { items: [], publicUrl: "" },
    hero: {
      destinationSlides: {
        australia: {
          title: "Study in Australia",
          description: "Compare degrees and intakes at Australian universities, and get help preparing your admission and student visa applications.",
          image: "/assets/Img/Australia.jpg",
        },
        "new-zealand": {
          title: "Study in New Zealand",
          description: "Explore universities and institutes, shortlist qualifications that fit your goals, and plan your next intake.",
          image: "/assets/Img/NewZealand/NewZealand.jpg",
        },
        uk: {
          title: "Study in the United Kingdom",
          description: "Explore undergraduate and postgraduate courses across the UK and plan your university applications, funding and documents.",
          image: "/assets/Img/uk-hero.jpg",
        },
        europe: {
          title: "Study in Europe",
          description: "Compare English-taught programmes across European destinations and check tuition, entry requirements and application deadlines.",
          image: "/assets/Img/Europe/Europe_hero.png",
        },
        canada: {
          title: "Study in Canada",
          description: "Compare Canadian college and university programmes, choose an intake and prepare your admission and study permit documents.",
          image: "/assets/Img/canada/canadaCountry.jpg",
        },
        "united-states": {
          title: "Study in the USA",
          description: "Shortlist US universities by major, location and budget, and prepare for each university’s application requirements.",
          image: "/assets/Img/USA/USA_hero.jpg",
        },
      },
      slides: [
        { title: "Meet with 80+ Universities at the World Education Fair In Your City!", description: "Meet representatives from top universities from Australia, New Zealand, UK, Europe, Canada, USA...", image: "/assets/Img/h1.png", imageAlt: "Students at a university fair" },
        { title: "Get Started with a Free Instant Virtual Meet with Experts", description: "Turn your study abroad aspirations into reality through a personalized virtual interaction.", image: "/assets/Img/h2.png", imageAlt: "Virtual consultation" },
        { title: "Dream, Discover & Conquer with Pangaea Pathways Your Study Abroad Partner", description: "Ready to start your overseas education journey? Talk to our expert counselors today.", image: "/assets/Img/h3.png", imageAlt: "Study abroad counseling" },
      ],
    },
    welcome: {
      title: "Welcome In Pangaea Pathways",
      description: "We are a Melbourne based global student advising and admission counseling agency helping international and domestic students achieve successful college and university admissions. With honesty, integrity, and professional commitment, we deliver complete application support and exceed expectations at every step of the journey.",
    },
    partners: {
      title: "Our Top Ranked Partners",
      buttonLabel: "View More Partners",
      logos: universityLogos,
    },
    dream: {
      title: "Steps to Your Dream Destination",
      image: "/assets/Img/d-2.png",
      buttonLabel: "Free Expert Consultation",
      steps: [
        { id: 1, title: "Education Counseling", desc: "One on One counseling with our country specialist. Shortlist your ideal destination, institution and program with their expert guidance." },
        { id: 2, title: "University Applications", desc: "Apply to your dream university. Our team will guide you through the application process." },
        { id: 3, title: "Loans & Scholarships", desc: "Explore financial options with our loan and scholarship expertise, making your dream education affordable." },
        { id: 4, title: "Visa Assistance", desc: "Get guidance on organising the documents for your student visa application." },
      ],
    },
    destinations: {
      title: "Popular Study Destinations",
      items: [
        { country: "Australia", image: "https://flagcdn.com/au.svg", description: "World-class education with post-study work rights", link: "/study/australia" },
        { country: "New Zealand", image: "https://flagcdn.com/nz.svg", description: "Free/low-cost education with strong career prospects", link: "/study/new-zealand" },
        { country: "United Kingdom", image: "https://flagcdn.com/gb.svg", description: "Historic universities with cutting-edge research", link: "/study/uk" },
        { country: "Europe", image: "https://flagcdn.com/eu.svg", description: "Affordable European education with strong career prospects.", link: "/study/europe" },
        { country: "Canada", image: "https://flagcdn.com/ca.svg", description: "Affordable tuition with excellent quality education", link: "/study/canada" },
        { country: "United States", image: "https://flagcdn.com/us.svg", description: "World-class universities with diverse opportunities", link: "/study/united-states" },
      ],
      buttonLabel: "Explore",
    },
    blogs: { title: "Latest Study Abroad Blogs & Visa Updates", readMoreLabel: "Read More", items: blogPosts },
    trendingCourses: { title: "Trending Courses", items: trendingCourses },
    freeCounselling: {
      title: "Get FREE Counselling Today!",
      description: "Enter your details and our expert will reach out to you to discuss your plans. By the way, all our services are free!",
      slotHeading: "Select Date & Time Slot",
      form: {
        firstNameLabel: "Name", firstNamePlaceholder: "First Name", lastNameLabel: "Surname", lastNamePlaceholder: "Surname",
        emailLabel: "Email", emailPlaceholder: "Email", phoneLabel: "Phone", phonePlaceholder: "+91 XXXXXXXXXX",
        destinationLabel: "Your preferred study destination", timelineLabel: "When do you plan to study?", yearLabel: "Your preferred year", yearPlaceholder: "Preferred Year",
        destinationPrompt: "-- Select Destination --", timelinePrompt: "-- Select Timeline --", destinations: ["Australia", "UK", "Canada", "New Zealand", "Europe", "United States"],
        timelines: ["Within 3 Months", "3-6 Months", "6-12 Months", "More than a Year"], submitLabel: "Get Free Counselling",
      },
    },
    consultationQuestions,
    consultation: { title: "Free Expert Consultation", description: "Answer a few quick questions to get matched with the right expert", startLabel: "Start Consultation", thanksTitle: "Thank You!", thanksDescription: "We'll connect you with the right expert for:", bookLabel: "Book Free Consultation Now", closeLabel: "Close", backLabel: "Back" },
  },
  "study-australia": makeStudyPage({ bannerImage: "/assets/Img/AuCountry/Australia.jpg", country: australiaCountry, universities: australiaUniversities, courses: australiaCourses, key: "australia" }),
  "study-canada": makeStudyPage({ bannerImage: "/assets/Img/canada/canadaCountry.jpg", country: canadaCountry, universities: canadaUniversities, courses: canadaCourses, key: "canada" }),
  "study-uk": makeStudyPage({ bannerImage: "/assets/Img/UK.jpg", country: ukCountry, universities: ukUniversities, courses: ukCourses, key: "uk" }),
  "study-new-zealand": makeStudyPage({ bannerImage: "/assets/Img/NewZealand/NewZealand.jpg", country: newZealandCountry, universities: newZealandUniversities, courses: newZealandCourses, key: "new zealand" }),
  "study-europe": makeStudyPage({ bannerImage: "/assets/Img/Europe/Europe_hero.png", country: europeCountry, universities: europeUniversities, courses: europeCourses, key: "europe" }),
  "study-united-states": makeStudyPage({ bannerImage: "/assets/Img/USA/USA_hero.jpg", country: usCountry, universities: usUniversities, courses: usCourses, key: "united states" }),
  "partnered-universities": {
    title: "Our Partnered Universities",
    heroTitle: "Pangaea represents over 200+ Universities across 6 Countries",
    heroDescription: "Pangaea has partnered with some of the best universities to study abroad giving students the option to choose from the best of the best for making their dreams come true. With an impressive roster of more than 200 foreign universities, we offer Indian students excellent opportunities for studying abroad.",
    countries: ["Australia", "New Zealand", "UK", "Europian", "Canada", "USA"],
    universities: [...australiaUniversities, ...newZealandUniversities, ...ukUniversities, ...europeUniversities, ...canadaUniversities, ...usUniversities],
    heroImage: "/assets/Img/university-campus-3d.webp",
    searchPlaceholder: "Search University",
  },
  courses: {
    title: "Discover Trending Courses Worldwide",
    countries: courseCatalog,
    universityLogos: [...australiaUniversities, ...canadaUniversities, ...ukUniversities, ...europeUniversities.flat(2), ...newZealandUniversities, ...usUniversities],
    searchPlaceholder: "Search courses or universities...",
    countryFilterLabel: "Countries",
    sectorFilterLabel: "Sectors",
    viewMoreLabel: "View More",
    emptyMessage: "No courses found for the selected sector.",
  },
  blogs: { title: "Latest Study Abroad Blogs & Visa Updates", items: blogPosts, filterLabel: "Filter by Country", readMoreLabel: "Read More" },
  "about-us": { title: "About Us", image: "/assets/Img/student.jpg", description: "Pangaea Pathways helps students plan their international education journey." },
  contact: {
    title: "Contact Us",
    officeTitle: "Office Address",
    officeAddress: "Office No: 156, Opera Business Hub,\nLajamni Chowk, Mota Varchha,\nSurat",
    phoneTitle: "Mobile",
    phones: "+91 70696 26269\n+91 84698 88281",
    emailTitle: "Email",
    email: "admin@pangaeapathways.com",
    formTitle: "Send us a Message",
    submitLabel: "Send Now",
    timeSlots: ["10 AM – 12 PM", "12 PM – 2 PM", "2 PM – 4 PM"],
    formLabels: { firstName: "Name *", lastName: "Surname", email: "Email address *", phone: "+91 Phone number *", contactTime: "Preferred Contact Time *", message: "Your message *" },
  },
  pte: {
    title: "PTE",
    image: "/assets/Img/pte/pte-study-illustration.webp",
    intro: "PTE Academic is the world's leading computer based test of English for study abroad and immigration. Typically, PTE Academic results are available within five business days.",
    info: [
      { title: "Artificial intelligence", description: "A scoring means that it’s not simply a single human assessing your English language skills, but a very clever algorithm that mimics how human markers would score, based on many responses." },
      { title: "Unbiased scoring", description: "When you take the PTE Academic test, what you say is graded by AI against thousands of previous responses. This means that you’re graded only on what you say, not your accent." },
      { title: "Flexible testing & fast results", description: "PTE Academic offers test takers incredible flexibility. Test results are typically delivered in just 5 business days." },
      { title: "Send your score unlimited times for free", description: "PTE Academic gives test takers the freedom to send their scores to as many organizations as they like without an additional fee." },
      { title: "Unlimited acceptance for study & migration", description: "PTE Academic is accepted by thousands of academic programs and approved for Australian and New Zealand student visa applications." },
    ],
    formTitle: "Register Now",
    submitLabel: "SEND MESSAGE",
    courseLabel: "Course Applied for",
    formPlaceholders: { name: "Name*", email: "Email*", phone: "+91 Mobile*", location: "Location*", message: "Enter Your Message*" },
  },
  "australia-blog": { title: "Australia Student Visa Update 2026: India’s Evidence Level Change Explained", image: "/assets/Img/b1.png", body: "" },
  "canada-blog": { title: "Start Your Business with 485 Visa: Launch Your Entrepreneurship Journey in Australia", image: "/assets/Img/b2.png", body: "" },
  "uk-blog": { title: "Can You Change Jobs on a 485 Without Hurting Your PR Plans?", image: "/assets/Img/b3.png", body: "" },
  terms: { title: "Terms and Conditions", body: "" },
  "privacy-policy": { title: "Privacy Policy", body: "" },
  "free-counselling": {
    title: "Book Your Free Consultation", description: "Choose a time that works for you and speak with an expert counselor.", slotHeading: "Select Date & Time Slot",
    form: {
      firstNameLabel: "Name", firstNamePlaceholder: "First Name", lastNameLabel: "Surname", lastNamePlaceholder: "Surname",
      emailLabel: "Email", emailPlaceholder: "Email", phoneLabel: "Phone", phonePlaceholder: "+91 XXXXXXXXXX",
      destinationLabel: "Your preferred study destination", timelineLabel: "When do you plan to study?", yearLabel: "Your preferred year", yearPlaceholder: "Preferred Year",
      destinationPrompt: "-- Select Destination --", timelinePrompt: "-- Select Timeline --", destinations: ["Australia", "UK", "Canada", "New Zealand", "Europe", "United States"],
      timelines: ["Within 3 Months", "3-6 Months", "6-12 Months", "More than a Year"], submitLabel: "Get Free Counselling",
    },
  },
};

export const CMS_PAGES = [
  { id: "site", label: "Header & Footer", route: "/", group: "Site settings" },
  { id: "home", label: "Home page", route: "/", group: "Pages" },
  { id: "study-australia", label: "Study in Australia", route: "/study/australia", group: "Study destinations" },
  { id: "study-canada", label: "Study in Canada", route: "/study/canada", group: "Study destinations" },
  { id: "study-uk", label: "Study in the UK", route: "/study/uk", group: "Study destinations" },
  { id: "study-new-zealand", label: "Study in New Zealand", route: "/study/new-zealand", group: "Study destinations" },
  { id: "study-europe", label: "Study in Europe", route: "/study/europe", group: "Study destinations" },
  { id: "study-united-states", label: "Study in the USA", route: "/study/united-states", group: "Study destinations" },
  { id: "partnered-universities", label: "Universities", route: "/partnered-universities", group: "Pages" },
  { id: "courses", label: "Courses", route: "/course", group: "Pages" },
  { id: "blogs", label: "Blogs", route: "/blogs", group: "Pages" },
  { id: "australia-blog", label: "Australia blog article", route: "/australia-blog", group: "Blog articles" },
  { id: "canada-blog", label: "Canada blog article", route: "/canada-blog", group: "Blog articles" },
  { id: "uk-blog", label: "UK blog article", route: "/uk-blog", group: "Blog articles" },
  { id: "about-us", label: "About Us", route: "/about-us", group: "Pages" },
  { id: "contact", label: "Contact Us", route: "/Contact", group: "Pages" },
  { id: "pte", label: "PTE", route: "/pte", group: "Pages" },
  { id: "terms", label: "Terms & Conditions", route: "/terms", group: "Pages" },
  { id: "privacy-policy", label: "Privacy Policy", route: "/privacy-policy", group: "Pages" },
  { id: "free-counselling", label: "Free Counselling", route: "/free-counselling", group: "Pages" },
];

export const ROUTE_TO_CMS_PAGE = {
  "/": "home",
  "/study/australia": "study-australia",
  "/study/canada": "study-canada",
  "/study/uk": "study-uk",
  "/study/new-zealand": "study-new-zealand",
  "/study/europe": "study-europe",
  "/study/united-states": "study-united-states",
  "/partnered-universities": "partnered-universities",
  "/course": "courses",
  "/blogs": "blogs",
  "/australia-blog": "australia-blog",
  "/canada-blog": "canada-blog",
  "/uk-blog": "uk-blog",
  "/about-us": "about-us",
  "/Contact": "contact",
  "/contact": "contact",
  "/pte": "pte",
  "/terms": "terms",
  "/privacy-policy": "privacy-policy",
  "/free-counselling": "free-counselling",
};


