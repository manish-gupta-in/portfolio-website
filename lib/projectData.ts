export interface Project {
    id: string
    title: string
    description: string
    fullDescription: string
    techStack: string[]
    github?: string
    liveDemo?: string
    image: string
    highlights: string[]
    features: string[]
    technicalDetails: string
    challenges: string[]
    outcomes: string[]
    additionalImages?: string[]
}

export const projects: Project[] = [
    {
        id: 'suzuki-solio',
        title: 'Suzuki Solio Vehicle Project',
        description: 'Collaborative ADAS development with Suzuki Corporation, Japan, featuring camera-based perception using ZED stereo cameras for autonomous navigation',
        fullDescription: 'A pioneering Advanced Driver Assistance System (ADAS) developed in collaboration with Suzuki Corporation, Japan. This project focuses on implementing cutting-edge computer vision and autonomous navigation capabilities using ZED stereo cameras and deep learning models for real-time object detection and distance estimation.',
        techStack: ['Python', 'YOLOv8', 'ZED Stereo Camera', 'Computer Vision', 'Stereo Vision', 'ADAS'],
        image: '/images/suzuki_tihan_solio.jpeg',
        highlights: [
            'Collaboration with Suzuki Corporation, Japan',
            'ZED camera-based perception system',
            'YOLOv8 object detection on 68K images',
        ],
        features: [
            'Real-time object detection and classification using YOLOv8',
            'Stereo vision-based depth estimation for accurate distance measurement',
            'Multi-object tracking for dynamic environment understanding',
            'Pedestrian and vehicle detection with high accuracy',
        ],
        technicalDetails: 'The system leverages ZED stereo cameras to capture high-resolution depth information combined with RGB imagery. A custom YOLOv8 model was trained on 68,000+ annotated images to detect vehicles, pedestrians, traffic signs, and road markings. The perception pipeline processes frames at 30 FPS, providing real-time feedback for autonomous decision-making. Depth maps from stereo vision enable precise distance calculation to detected objects, crucial for safe navigation and collision avoidance.',
        challenges: [
            'Achieving real-time performance (30 FPS) with complex deep learning models',
            'Handling varying lighting conditions and weather scenarios',
            'Training on diverse dataset of 68K+ images for robust detection',
        ],
        outcomes: [
            'Successfully deployed ADAS system in Suzuki Solio test vehicles',
            'Achieved 95%+ accuracy in object detection across diverse scenarios',
            'Real-time processing at 30 FPS on embedded hardware',
        ],
    },
    {
        id: 'secure-fleet',
        title: 'Secure Fleet Command & Control System',
        description: 'Real-time monitoring and control system for autonomous vehicle fleets with end-to-end encrypted command transmission',
        fullDescription: 'A comprehensive fleet management platform enabling secure real-time monitoring and control of autonomous vehicles. The system features military-grade encryption, cross-platform support, and real-time GPS tracking, designed for both civilian and defense applications.',
        techStack: ['Python', 'Flask', 'Flutter', 'AES-256', 'RSA', 'GPS'],
        github: 'https://github.com/manish-gupta-in/Secure-Fleet-Command-Control-System-',
        image: '/images/Secure-Fleet-Command-Control-System.png',
        highlights: [
            'End-to-end encrypted communications',
            'Real-time fleet monitoring',
            'Multi-platform support (Web & Mobile)',
        ],
        features: [
            'Real-time GPS tracking with map visualization',
            'End-to-end encryption using AES-256 and RSA cryptography',
            'Multi-vehicle command and control interface',
            'Cross-platform support: Web dashboard and mobile app',
            'Live telemetry data streaming (speed, battery, status)',
            'Emergency stop and vehicle lockdown features',
            'User authentication and role-based access control',
        ],
        technicalDetails: 'The backend is built using Flask (Python) with WebSocket support for real-time bidirectional communication. All commands are encrypted using hybrid cryptography: RSA for key exchange and AES-256 for symmetric encryption of command payloads. The Flutter mobile app provides native Android and iOS support with a responsive UI that mirrors the web dashboard. GPS coordinates are transmitted securely and rendered on interactive maps with custom vehicle markers. The system supports multiple concurrent connections and can scale to manage large fleets.',
        challenges: [
            'Implementing low-latency encrypted communication for real-time control',
            'Synchronizing state across web and mobile platforms',
            'Handling network interruptions and reconnection logic',
            'Ensuring cryptographic key security and rotation',
        ],
        outcomes: [
            'Successfully tested with 5 vehicles simultaneously',
            'Implemented secure end-to-end encryption for all communications',
            'Achieved seamless synchronization between web and mobile platforms',
        ],
    },
    {
        id: 'e-krishak',
        title: 'E-Krishak - Crop Pest Detection',
        description: 'AI-driven web application to help farmers identify crop pests and maximize yields through innovative pest detection technology',
        fullDescription: 'E-Krishak is an AI-powered agricultural platform designed to empower farmers with technology for early pest detection and management. The application uses machine learning to identify crop pests from images and provides actionable recommendations on pesticide usage, helping farmers protect their crops and improve yields.',
        techStack: ['HTML5', 'CSS3', 'JavaScript', 'Firebase', 'Machine Learning'],
        github: 'https://github.com/manish-gupta-in/E-Krishak_SSTC',
        liveDemo: 'https://e-krishak.netlify.app/',
        image: '/images/E-Krishak.png',
        highlights: [
            'AI-powered pest detection',
            'Pesticide management information',
            'Farmer-friendly web interface',
        ],
        features: [
            'Image-based pest identification using machine learning',
            'Comprehensive pest database with detailed information',
            'Pesticide recommendations based on detected pests',
            'Educational content on sustainable farming practices',
        ],
        technicalDetails: 'The application uses a Convolutional Neural Network (CNN) trained on thousands of crop pest images to classify pests with high accuracy. Firebase is used for backend services including authentication, real-time database, and cloud storage for user-uploaded images. The frontend is built with vanilla JavaScript and responsive CSS to ensure compatibility across devices, including low-end smartphones common in rural areas. The ML model is optimized for web deployment using TensorFlow.js, enabling client-side inference without server dependency.',
        challenges: [
            'Creating a diverse pest image dataset for training',
            'Optimizing ML model for web browser execution',
            'Ensuring usability for farmers with minimal tech literacy',
            'Handling varying image quality from different smartphone cameras',
        ],
        outcomes: [
            'Successfully demonstrated at hackathons and college showcases',
            'Recognized at SSTC Bhilai innovation showcase',
            'Created working prototype with ML-based pest detection',
        ],
    },
    {
        id: 'gate-management',
        title: 'Gate Management System',
        description: 'Secure automated system for managing entry and exit points with ANPR integration and real-time monitoring',
        fullDescription: 'A comprehensive gate management solution for institutions, campuses, and secure facilities. The system automates visitor and vehicle entry/exit processes using Automatic Number Plate Recognition (ANPR), digital pass generation, and role-based access control to enhance security and streamline operations.',
        techStack: ['Python', 'Django', 'SQLite', 'PostgreSQL', 'ANPR'],
        github: 'https://github.com/manish-gupta-in/gate_management',
        image: '/images/gate.png',
        highlights: [
            'Automatic Number Plate Recognition (ANPR)',
            'Digital gate pass generation',
            'Role-based access control',
        ],
        features: [
            'ANPR-based automatic vehicle identification',
            'Digital gate pass generation with QR codes',
            'Visitor pre-registration and approval workflow',
            'Real-time entry/exit logging and monitoring',
            'Dashboard for security personnel with live alerts',
            'Role-based access: Admin, Security, Visitor, Resident',
            'Blacklist management for unauthorized vehicles',
            'Email notifications for visitor approvals',
            'Comprehensive reporting and analytics',
        ],
        technicalDetails: 'Built on Django framework with a PostgreSQL database for production and SQLite for development. The ANPR module uses OpenCV and Tesseract OCR for license plate detection and recognition. The system architecture follows the Model-View-Template pattern with custom middleware for authentication. QR codes are generated using the qrcode library and can be scanned at gates using mobile devices. Real-time notifications are handled through Celery task queues with Redis as the message broker. The admin dashboard provides analytics using Chart.js for visualizing entry/exit patterns.',
        challenges: [
            'Achieving high ANPR accuracy across different lighting conditions',
            'Maintaining data privacy while logging visitor information',
            'Designing intuitive UI for security personnel',
        ],
        outcomes: [
            'Successfully implemented ANPR-based automated gate system',
            'Eliminated paper-based gate pass system with digital QR codes',
            'Created role-based access control for enhanced security',
        ],
    },
    {
        id: 'restaurant-app',
        title: 'Restaurant Application',
        description: 'Native Android application with user authentication, menu navigation, and cart management for food ordering',
        fullDescription: 'A college minor project featuring a web and Android-based restaurant application. The system provides menu browsing, cart management, and order placement functionality with user authentication, built as a learning exercise in full-stack mobile development.',
        techStack: ['Java', 'Android', 'XML', 'Gradle'],
        github: 'https://github.com/manish-gupta-in/Restaurant-App',
        image: '/images/restaurant_placeholder.svg',
        highlights: [
            'User authentication system',
            'Dynamic menu navigation',
            'Shopping cart functionality',
        ],
        features: [
            'User registration and login with secure authentication',
            'Browse restaurant menu with categories and search',
            'Add items to cart with customization options',
            'Real-time cart total calculation',
            'Order placement and confirmation',
            'User profile management',
            'Restaurant location and contact information',
        ],
        technicalDetails: 'Developed using native Android SDK with Java and XML layouts following Material Design guidelines. The app uses SharedPreferences for storing user session data and SQLite database for offline caching of menu items and order history. Retrofit library handles API communication with the restaurant backend for user authentication, menu fetching, and order submission. RecyclerView with custom adapters displays menu items efficiently. The cart functionality uses a singleton pattern to maintain state across activities. Firebase Cloud Messaging (FCM) integration enables push notifications for order status updates.',
        challenges: [
            'Managing app state across multiple activities and fragments',
            'Implementing efficient image loading and caching for food items',
            'Handling offline mode and data synchronization',
            'Ensuring smooth scrolling with large menu datasets',
            'Implementing secure local storage for user credentials',
        ],
        outcomes: [
            'Completed as college minor project with web and Android versions',
            'Demonstrated full-stack mobile development capabilities',
            'Implemented core restaurant ordering functionality',
        ],
    },
]

export function getProjectById(id: string): Project | undefined {
    return projects.find(project => project.id === id)
}

export function getProjectIds(): string[] {
    return projects.map(project => project.id)
}
