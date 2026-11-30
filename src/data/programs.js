import entrepreneurshipImg from '../assets/images/ysse-career.jpg';
import leadershipImg from '../assets/images/ysse-community.jpg';
import techImg from '../assets/images/ysse-training.jpg';
import careerImg from '../assets/images/ysse-tech.jpg';
import trainingImg from '../assets/images/ysse-hero.jpg';
import communityImg from '../assets/images/ysse-entrepreneurship.jpg';

export const PROGRAM_CATEGORIES = [
  'All',
  'Training & Development',
  'Leadership',
  'Entrepreneurship',
  'Career Development',
  'Community Engagement',
  'Technology & Innovation',
];

export const programs = [
  {
    id: 1,
    title: 'Social Entrepreneurship & YSSE Shop Incubation',
    shortDescription:
      'Empowering youth-led ventures and marginalized artisans to turn sustainable ideas into fair-wage enterprises.',
    fullDescription:
      'YSSE champions social entrepreneurship as a practical pathway to solve youth unemployment and poverty. Through venture mentorship and the YSSE Shop social commerce bridge, emerging founders and local producers connect with national and global markets while maintaining measurable community impact.',
    category: 'Entrepreneurship',
    duration: '12 Weeks',
    format: 'Venture Workshops & Market Mentorship',
    eligibility: 'Aspiring Social Entrepreneurs & Youth Founders',
    highlights: [
      'Sustainable business modeling and social impact validation',
      'Market linkage opportunities through the YSSE Shop ecosystem',
      'Guidance from founders, advisors, and ecosystem mentors',
    ],
    image: entrepreneurshipImg,
  },
  {
    id: 2,
    title: 'General Member Leadership Program',
    shortDescription:
      'A structured 6-month online cohort nurturing ethical leadership, cross-cultural teamwork, and civic action.',
    fullDescription:
      'The YSSE General Member Program offers a 6-month collaborative environment where students and young leaders actively contribute to social initiatives. Participants strengthen communication, organizational planning, and inclusive leadership skills alongside peers across multiple countries.',
    category: 'Leadership',
    duration: '6 Months',
    format: 'Structured Online Cohort & Team Projects',
    eligibility: 'Students & Youth Leaders Worldwide',
    highlights: [
      'Hands-on collaboration across YSSE operational wings',
      'Youth Policy Dialogue participation and peer leadership circles',
      'Verified contribution recognition upon cohort completion',
    ],
    image: leadershipImg,
  },
  {
    id: 3,
    title: 'YSSE Digital Innovation & Web Fellowship',
    shortDescription:
      'Hands-on technology track building modern web applications, digital literacy, and collaborative engineering skills.',
    fullDescription:
      'Designed for aspiring builders and digital changemakers, this fellowship walks participants through responsive web design, JavaScript application logic, modular React architectures, and accessible user experiences tailored for community-facing platforms.',
    category: 'Technology & Innovation',
    duration: '10 Weeks',
    format: 'Hands-on Labs & Guided Builds',
    eligibility: 'Beginner to Intermediate Tech Learners',
    highlights: [
      'Component-driven frontend engineering with React and Vite',
      'Multi-page client-side routing and interactive state management',
      'Mobile-first CSS architecture and accessibility standards',
    ],
    image: techImg,
  },
  {
    id: 4,
    title: 'YSSE Virtual Internship Program',
    shortDescription:
      'A 4.5-month global talent laboratory providing remote mentorship, skill mastery, and real-world project delivery.',
    fullDescription:
      'The YSSE Virtual Internship Program equips university students and recent graduates with practical workplace readiness. Interns specialize in areas such as marketing, research, communications, and project coordination while receiving dedicated mentorship and live team experience.',
    category: 'Career Development',
    duration: '4.5 Months',
    format: 'Remote Internship & Weekly Mentorship',
    eligibility: 'University Students & Fresh Graduates',
    highlights: [
      'Real project ownership across active YSSE departments',
      'Portfolio, CV, and professional communication coaching',
      'Global networking with interns and mentors',
    ],
    image: careerImg,
  },
  {
    id: 5,
    title: 'YSSE Academy Professional Training',
    shortDescription:
      'Democratizing practical professional training through courses in leadership, project management, and facilitation.',
    fullDescription:
      'YSSE Academy serves as the central educational hub bridging formal education and real-world skills. Through interactive cohorts, live workshops, and mentor-led clinics, learners sharpen public speaking, proposal writing, and community project management.',
    category: 'Training & Development',
    duration: '6 Weeks',
    format: 'Interactive Workshops & Live Clinics',
    eligibility: 'Open to Youth & Emerging Professionals',
    highlights: [
      'Structured leadership and project management curriculum',
      'Practical presentation and facilitation exercises',
      'Actionable feedback from industry practitioners',
    ],
    image: trainingImg,
  },
  {
    id: 6,
    title: 'Youth Ambassador & Charity Hub Outreach',
    shortDescription:
      'Mobilizing campus ambassadors and volunteers for grassroots education, healthcare, and food security initiatives.',
    fullDescription:
      'Combining the reach of the Youth Ambassador Program with YSSE Charity Hub, student teams organize campus awareness drives, Ekmutho Ahar meal distributions, educational support for underprivileged learners, and emergency relief coordination.',
    category: 'Community Engagement',
    duration: '6 Months',
    format: 'Campus Chapters & Field Outreach',
    eligibility: 'College & University Student Volunteers',
    highlights: [
      'Represent YSSE and build peer networks on campus',
      'Coordinate Charity Hub relief, healthcare, and education drives',
      'Develop grassroots community mobilization experience',
    ],
    image: communityImg,
  },
];
