export const profileData = {
    name: 'Hemanshu Thakar',
    role: 'Full-Stack Developer',
    email: 'Himanshuthakar8181@gmail.com',
    phone: '+91 70162 83990',
    birthday: 'May 14, 2003',
    location: 'Ahmedabad, Gujarat',
    avatar: 'https://hemanshuthakar8182.github.io/Hemanshu-Thakar/assets/images/my-avatar.png',
    bio: 'Full-Stack Developer with 2+ years of hands-on experience across React, Angular, ASP.NET Web APIs, PHP, and SQL databases. Currently building scalable web applications at Future Stack Solution. Skilled in full-stack development, RESTful API design, role-based authentication, and responsive UI. Passionate about clean architecture, performance optimization, and delivering real-world digital solutions.',
};

export const skillsData = [
    {
        category: 'Frontend',
        items: ['React JS', 'Angular', 'Next JS', 'Vue JS', 'JavaScript', 'Bootstrap', 'HTML', 'CSS']
    },
    {
        category: 'Backend',
        items: ['PHP', '.NET Web API', '.NET MVC', 'ASP.NET']
    },
    {
        category: 'Database',
        items: ['Microsoft SQL Server', 'MySQL', 'Mongo DB']
    },
    {
        category: 'Tools',
        items: ['Git', 'Postman', 'Visual Studio', 'VS Code']
    },
    {
        category: 'Languages',
        items: ['C#', 'JavaScript', 'PHP', 'C', 'Java']
    }
];

export const projects = [
    {
        id: 8,
        title: 'Enterprise Operations Portal',
        company: 'Future Stack Solution',
        type: 'Enterprise (NDA)',
        points: [
            'Full-stack web application built with ASP.NET, React.js, RESTful APIs, and SQL Server to streamline internal business operations and data workflows.',
            'Implemented role-based authentication, structured CRUD modules, and responsive admin dashboards tailored for enterprise users.',
            'Focused on clean backend-frontend separation, API reliability, and scalable SQL database design.'
        ],
        caseStudy: {
            challenge: 'Replace fragmented manual tracking with a unified, role-secured web application capable of handling complex multi-module business workflows.',
            architecture: 'React.js modular SPA frontend paired with ASP.NET REST APIs, token/session authentication, and normalized SQL Server schemas.',
            outcome: 'Delivered responsive enterprise workflows, secure authentication modules, and clean maintainable full-stack architecture.'
        },
        tags: ['React JS', 'ASP.NET', 'REST API', 'SQL Server'],
        github: '#',
        demo: '#'
    },
    {
        id: 1,
        title: 'HomeArize Software',
        company: 'Buoyancy Software',
        type: 'Commercial',
        points: [
            'HomeArize is a full-stack flooring business management system built using Angular and ASP.NET Web API. The application helps manage room layouts, flooring projects, order tracking, and client workflows in an organized manner.',
            'I developed a modular and scalable Angular frontend integrated with secure REST APIs built in ASP.NET (C#). The system supports role-based access, structured data handling, and optimized SQL Server queries to ensure smooth performance and reliability.',
            'This project demonstrates my ability to build enterprise-level applications with clean architecture and efficient frontend-backend integration.'
        ],
        caseStudy: {
            challenge: 'Flooring businesses needed an end-to-end SaaS system to coordinate room layouts, project estimates, order tracking, and client operations.',
            architecture: 'Modular Angular feature architecture consuming ASP.NET Web API (C#) endpoints backed by SQL Server with role-based access control.',
            outcome: 'Streamlined multi-step project and order workflows while optimizing API calls and frontend rendering performance.'
        },
        tags: ['Angular', 'ASP.NET C# API', 'JS', 'HTML', 'CSS', 'Bootstrap'],
        github: '#',
        demo: 'https://app.homearize.com/'
    },
    {
        id: 2,
        title: 'Naroda Group',
        company: 'Vibrant India Tech',
        type: 'Commercial',
        points: [
            'Naroda Group is a full-stack real estate platform developed using React JS and PHP REST APIs. The platform allows users to explore residential flats and commercial office spaces with dynamic filtering and inquiry management features.',
            'I built a responsive React frontend integrated with secure PHP backend APIs for handling property listings, customer inquiries, and administrative workflows. The system includes an admin dashboard for managing buildings, floors, units, and leads efficiently. Optimized MySQL queries were implemented to ensure fast data retrieval and smooth performance.',
            'This project highlights my ability to develop scalable property management platforms with secure backend integration and structured database design.'
        ],
        caseStudy: {
            challenge: 'Real estate buyers and admins needed fast filtering across buildings, floors, and units alongside a centralized lead management workflow.',
            architecture: 'React.js frontend with reusable filter/listing components connected to PHP REST APIs, role-based Admin/User auth, and indexed MySQL tables.',
            outcome: 'Enabled rapid property discovery for visitors and unified unit/lead management for administrators.'
        },
        tags: ['React JS', 'PHP (REST API)', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'Bootstrap'],
        github: '#',
        demo: 'https://narodagroup.com/'
    },
    {
        id: 3,
        title: 'Vibrant India Trade',
        company: 'Vibrant India Tech',
        type: 'Commercial',
        points: [
            'Vibrant India Trade is a product-based web platform developed using JavaScript and PHP REST APIs. The application is designed to showcase kitchenware products with category management and inquiry-based purchasing functionality.',
            'I developed the frontend interface with dynamic product rendering and integrated secure backend APIs for managing products, categories, and customer inquiries. The system uses MySQL for efficient data handling and structured CRUD operations.',
            'This project demonstrates my skills in building secure, dynamic product platforms with proper API architecture and optimized database performance.'
        ],
        caseStudy: {
            challenge: 'Showcase a large catalog of kitchenware products with category filtering and an inquiry-driven B2B/B2C lead flow.',
            architecture: 'Dynamic JavaScript UI integrated with PHP REST APIs and MySQL CRUD services for categories, products, and customer inquiries.',
            outcome: 'Improved catalog discoverability and automated structured customer inquiry capture.'
        },
        tags: ['JavaScript', 'PHP (REST API)', 'MySQL', 'HTML', 'CSS', 'Bootstrap'],
        github: '#',
        demo: 'https://vibrantindiatrade.in/'
    },
    {
        id: 4,
        title: 'Arrow Laser Machine',
        company: 'Vibrant India Tech',
        type: 'Commercial',
        points: [
            'Arrow Laser Machine is a responsive industrial product website developed using React JS. The platform focuses on presenting machinery products professionally while generating customer inquiries.',
            'I built reusable React components and structured layouts to ensure responsiveness across all devices. The website is optimized for performance, clean UI presentation, and improved user engagement.',
            'This project showcases my frontend development expertise, UI structuring ability, and focus on building responsive business websites.'
        ],
        caseStudy: {
            challenge: 'Present complex industrial laser machinery clearly to prospective buyers across desktop and mobile devices.',
            architecture: 'Component-driven React.js UI with responsive Bootstrap layouts and inquiry conversion sections.',
            outcome: 'Delivered a fast, mobile-ready industrial showcase built for lead generation.'
        },
        tags: ['React JS', 'HTML', 'CSS', 'Bootstrap'],
        github: '#',
        demo: 'https://arrowlasermachine.com/'
    },
    {
        id: 5,
        title: 'HomeArize Website',
        company: 'Buoyancy Software',
        type: 'Commercial',
        points: [
            'Created a responsive customer-facing marketing website using HTML, CSS, Bootstrap, and JavaScript to showcase product features and pricing.',
            'Designed engaging layouts with CTAs and contact forms to support lead generation across desktop and mobile devices.'
        ],
        caseStudy: {
            challenge: 'Build a clear marketing presence explaining the HomeArize SaaS platform features and pricing tiers.',
            architecture: 'Responsive HTML5, CSS3, Bootstrap, and interactive JavaScript CTA/contact flows.',
            outcome: 'Established a responsive product marketing storefront supporting customer onboarding.'
        },
        tags: ['JS', 'HTML', 'CSS', 'Bootstrap'],
        github: '#',
        demo: 'https://www.homearize.com/'
    },
    {
        id: 6,
        title: 'Natraj Steel',
        company: 'Vibrant India Tech',
        type: 'Commercial',
        points: [
            'Developed a responsive, product-focused informational website for Natraj Steel using JavaScript, HTML, CSS, and Bootstrap, optimized for desktop and mobile devices.'
        ],
        caseStudy: {
            challenge: 'Create a clean, trustworthy digital catalog for industrial steel products.',
            architecture: 'Static/dynamic responsive web architecture built with HTML, CSS, Bootstrap, and JavaScript.',
            outcome: 'Delivered fast-loading responsive brand presence across devices.'
        },
        tags: ['JavaScript', 'HTML', 'CSS', 'Bootstrap'],
        github: '#',
        demo: 'https://natrajsteel.com/'
    },
    {
        id: 7,
        title: 'Dinesh Industries Tech',
        company: 'Vibrant India Tech',
        type: 'Commercial',
        points: [
            'Developed a responsive, product-focused informational website for Dinesh Industries using JavaScript, HTML, CSS, and Bootstrap, optimized for desktop and mobile devices.'
        ],
        caseStudy: {
            challenge: 'Establish an accessible online showcase for industrial manufacturing products.',
            architecture: 'Responsive Bootstrap grid, semantic HTML, custom CSS styling, and interactive JavaScript.',
            outcome: 'Provided a clean mobile-friendly product portal for prospective clients.'
        },
        tags: ['JavaScript', 'HTML', 'CSS', 'Bootstrap'],
        github: '#',
        demo: 'https://dineshindustriestech.com/'
    },
];

export const experienceData = [
    {
        title: 'Full Stack Developer',
        company: 'Future Stack Solution',
        location: 'Ahmedabad, Gujarat',
        period: 'Current',
        isCurrent: true,
        points: [
            'Currently working as a Full Stack Developer, developing scalable web applications using ASP.NET, React.js, REST APIs, and SQL databases.',
            'Experienced in frontend development, backend integration, CRUD operations, authentication systems, and responsive UI design.',
            'Building and maintaining enterprise-grade features with a focus on code quality, performance, and security.'
        ]
    },
    {
        title: 'Full Stack Developer',
        company: 'Vibrant India Tech',
        location: 'Ahmedabad, Gujarat',
        period: 'Nov 2025 — Apr 2026',
        isCurrent: false,
        points: [
            'Designed and developed scalable full-stack web applications using React.js and PHP REST APIs.',
            'Implemented role-based authentication and authorization (Admin/User modules).',
            'Integrated MySQL database with optimized queries to improve response time.',
            'Built reusable React components to enhance maintainability and reduce development time.',
            'Collaborated with UI/UX teams to improve user experience and responsiveness across devices.'
        ]
    },
    {
        title: 'Full Stack Developer',
        company: 'Buoyancy Software',
        location: 'Ahmedabad, Gujarat',
        period: 'June 2024 — Nov 2024',
        isCurrent: false,
        points: [
            'Built and maintained Angular-based enterprise user interfaces using modular architecture.',
            'Developed and consumed RESTful APIs using ASP.NET Web API (C#).',
            'Optimized API calls and improved frontend performance.',
            'Participated in requirement analysis and feature implementation.',
            'Ensured smooth frontend-backend integration and debugging of production issues.'
        ]
    },
    {
        title: 'Web Designer (Teaching Assistant)',
        company: 'Darshan Institute of Engineering & Technology',
        location: 'Rajkot, Gujarat',
        period: '2023 — 2024',
        isCurrent: false,
        points: [
            'Mentored students in HTML, CSS, Bootstrap, and JavaScript.',
            'Designed structured UI components for educational web modules.',
            'Assisted in frontend project reviews and debugging sessions.'
        ]
    }
];

export const educationData = [
    {
        degree: 'Bachelor of Engineering (Computer Engineering)',
        period: '2020 — 2024',
        institution: 'Darshan Institute of Engineering & Technology',
        location: 'Rajkot, Gujarat',
        score: 'CGPA : 7.73',
        highlights: [
            'Data Structures & Algorithms',
            'Database Management Systems',
            'Web Technologies & API Design',
            'Software Engineering',
            'Object-Oriented Programming'
        ]
    }
];

export const certificatesData = [
    {
        title: 'Internship Completion Certificate - Fullstack Development',
        year: 'November 2024',
        issuedBy: 'Buoyancy Software LLP',
        description: 'Successfully completed internship in Fullstack Development at Buoyancy Software LLP, gaining hands-on experience in HTML, CSS, Bootstrap, JavaScript, and Angular.'
    },
    {
        title: 'Hackathon Participation Certificate - Road Accident Project',
        year: '2024',
        issuedBy: 'Gateway Group (College Hackathon)',
        description: 'Participated in a hackathon organized by Gateway Group during final year of college. Collaborated on a team project to build a Road Accident Management System using ASP.NET MVC (C#).'
    }
];
