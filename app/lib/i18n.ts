export const locales = ['en', 'hi', 'mr'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';
export const storageKey = 'maiamma-language';

export const localeLabels: Record<Locale, string> = {
  en: 'English',
  hi: 'हिन्दी',
  mr: 'मराठी',
};

export interface Messages {
  nav: {
    features: string;
    portals: string;
    insights: string;
    language: string;
  };
  home: {
    brandLine: string;
    brandSubheading: string;
    hero: {
      badge: string;
      title: string;
      description: string;
      primaryCta: string;
      secondaryCta: string;
      stats: { label: string; value: string }[];
      panelBadge: string;
      panelTitle: string;
      panelDescription: string;
      panelHighlights: { label: string; value: string }[];
    };
    featureSection: {
      smallLabel: string;
      heading: string;
      description: string;
      featureLabel: string;
      cardDescription: string;
      features: string[];
    };
    portalSection: {
      smallLabel: string;
      heading: string;
      description: string;
      cards: {
        title: string;
        description: string;
        highlights: string[];
      }[];
    };
    journeySection: {
      smallLabel: string;
      heading: string;
      description: string;
      journeys: {
        title: string;
        description: string;
        points: string[];
        icon: string;
      }[];
    };
    insightsSection: {
      smallLabel: string;
      heading: string;
      description: string;
      metrics: { label: string; value: string; accent: string }[];
      stats: { label: string; value: string }[];
    };
    footer: {
      title: string;
      description: string;
      requestDemo: string;
      trustedBy: string;
      links: { label: string; href: string }[];
      copyright: string;
    };
  };
  dashboard: {
    shell: {
      title: string;
      subtitle: string;
      quickActions: {
        label: string;
        homework: string;
        attendance: string;
        communication: string;
      };
      nav: {
        overview: string;
        attendance: string;
        homework: string;
        messages: string;
        security: string;
      };
      helpTitle: string;
      helpDescription: string;
      navigationLabel: string;
      schoolLabel: string;
      languageLabel: string;
      securityCenter: string;
      welcomeBack: string;
    };
    profile: {
      sectionLabel: string;
      studentName: string;
      studentInfo: string;
      campus: string;
      guardian: string;
      section: string;
      class: string;
      roll: string;
    };
    attendanceCard: {
      sectionLabel: string;
      title: string;
      badge: string;
      percentLabel: string;
      streakLabel: string;
      absentLabel: string;
      trendLabel: string;
    };
    homeworkCard: {
      sectionLabel: string;
      title: string;
      itemsLabel: string;
      pendingStatus: string;
      completedStatus: string;
      duePrefix: string;
      homeworkItems: {
        subject: string;
        title: string;
        due: string;
        status: string;
      }[];
    };
    kpiCards: {
      label: string;
      value: string;
      delta: string;
      trend: string;
    }[];
    transportCard: {
      sectionLabel: string;
      title: string;
      badge: string;
      driverLabel: string;
      routeLabel: string;
      etaLabel: string;
      nextStopLabel: string;
      routeInfoLabel: string;
    };
    aiAssistant: {
      sectionLabel: string;
      title: string;
      description: string;
      button: string;
      status: string;
    };
    performanceCard: {
      sectionLabel: string;
      title: string;
      badgeLabel: string;
      badgeDetail: string;
      infoCards: {
        title: string;
        description: string;
        highlight: string;
      }[];
      progressTitle: string;
      progressChange: string;
    };
    communication: {
      sectionLabel: string;
      title: string;
      unreadLabel: string;
      newLabel: string;
      messages: {
        author: string;
        role: string;
        text: string;
      }[];
    };
    announcements: {
      sectionLabel: string;
      title: string;
      alertsLabel: string;
      notes: {
        title: string;
        note: string;
        type: string;
      }[];
    };
    fees: {
      sectionLabel: string;
      title: string;
      dueStatus: string;
      paidLabel: string;
      pendingLabel: string;
      payNow: string;
      downloadReceipt: string;
    };
    marketplace: {
      sectionLabel: string;
      title: string;
      topPicks: string;
      addToCart: string;
      items: {
        name: string;
        description: string;
        action: string;
      }[];
    };
  };
}

export const messages: Record<Locale, Messages> = {
  en: {
    nav: {
      features: 'Features',
      portals: 'Portals',
      insights: 'Insights',
      language: 'Language',
    },
    home: {
      brandLine: 'MAIAMMA School Hub',
      brandSubheading:
        'A premium school management experience with modern portals for parents, students, teachers, and admins.',
      hero: {
        badge: 'Future-ready school hub',
        title: 'A premium education platform that inspires every school journey.',
        description:
          'Create engaging student experiences with achievement badges, learning pathways, attendance streaks, and a joyful campus ecosystem.',
        primaryCta: 'Explore Features',
        secondaryCta: 'View Insights',
        stats: [
          { label: 'Live uptime', value: '99.99%' },
          { label: 'School districts', value: '120+' },
          { label: 'Student reach', value: '85k+' },
        ],
        panelBadge: 'Unified Portal',
        panelTitle: 'Every role powered by a premium digital experience.',
        panelDescription:
          'Fast access to attendance, homework, analytics, communication, and operations with a modern interface built for today’s schools.',
        panelHighlights: [
          { label: 'Portal access', value: 'Parent · Student · Teacher · Admin' },
          { label: 'Secure login', value: 'Single sign-on ready' },
          { label: 'Reports', value: 'Automated insights' },
        ],
      },
      featureSection: {
        smallLabel: 'Core capabilities',
        heading: 'Premium school features built for speed, clarity, and scale.',
        description:
          'A modern school hub that delivers attendance, homework, reports, announcements, communications, events, and transport tracking in one elegant interface.',
        featureLabel: 'Feature',
        cardDescription: 'Designed to keep your school community aligned, engaged, and efficient from day one.',
        features: [
          'Attendance Management',
          'Homework Management',
          'Results & Report Cards',
          'School Announcements',
          'Parent Communication',
          'Events Management',
          'Transport Tracking',
        ],
      },
      portalSection: {
        smallLabel: 'Portals',
        heading: 'Role-based portals for families, learners, teachers, and administrators.',
        description:
          'One polished experience for every school role, with tailored workflows and intelligent task automation.',
        cards: [
          {
            title: 'Parent Portal',
            description:
              'Monitor attendance, receive announcements, review homework, and engage directly with teachers from one polished dashboard.',
            highlights: [
              'Real-time attendance snapshots',
              'Homework review',
              'Message teachers',
              'Event invitations',
            ],
          },
          {
            title: 'Student Portal',
            description:
              'Students access assignments, grades, timetables, and school news with a clean mobile-first workflow designed for focus.',
            highlights: [
              'Assignment timelines',
              'Grades tracker',
              'Class announcements',
              'Activity calendar',
            ],
          },
          {
            title: 'Teacher Portal',
            description:
              'Teachers plan lessons, track attendance, publish homework, and share reports with minimal friction and maximum impact.',
            highlights: [
              'Attendance tools',
              'Homework publishing',
              'Report comments',
              'Parent updates',
            ],
          },
          {
            title: 'School Admin Portal',
            description:
              'Administrators gain oversight across classes, announcements, transport, and analytics for smarter school operations.',
            highlights: [
              'Dashboard analytics',
              'Transport monitoring',
              'Announcement control',
              'Secure admin workflows',
            ],
          },
        ],
      },
      journeySection: {
        smallLabel: 'Journey highlights',
        heading: 'Education journeys designed for every school role.',
        description:
          'From parent support to student growth and teacher productivity, each journey is crafted to feel inspiring and easy to follow.',
        journeys: [
          {
            title: 'Parent Journey',
            description:
              'Support children with attendance insights, classroom updates, and family-friendly communication.',
            points: ['Homework transparency', 'Event invitations', 'Growth updates', 'Family engagement'],
            icon: '🎒',
          },
          {
            title: 'Student Learning Journey',
            description:
              'Build motivation with learning pathways, streaks, and achievement rewards that feel fun and meaningful.',
            points: ['Skill trackers', 'XP goals', 'Achievement badges', 'Study streaks'],
            icon: '🤖',
          },
          {
            title: 'Teacher Productivity Journey',
            description:
              'Bring lesson planning and feedback into one intuitive workflow, so educators spend more time teaching.',
            points: ['Smart planning', 'Assessment flow', 'Parent follow-ups', 'Resource sharing'],
            icon: '🧑‍🏫',
          },
          {
            title: 'School Growth Journey',
            description:
              'Turn campus operations into strategic growth with analytics, engagement metrics, and academic progress tracking.',
            points: ['Campus analytics', 'Enrollment signals', 'Announcements reach', 'Transport efficiency'],
            icon: '🏫',
          },
        ],
      },
      insightsSection: {
        smallLabel: 'Performance at a glance',
        heading: 'Data-driven insights for every school environment.',
        description:
          'Measure outcomes, improve communication, and streamline operations with powerful analytics built into every portal.',
        metrics: [
          { label: 'Reports delivered', value: '58k+', accent: 'bg-cyan-400/10 text-cyan-200' },
          { label: 'Homework completed', value: '92%', accent: 'bg-violet-500/10 text-violet-200' },
        ],
        stats: [
          { label: 'Overall satisfaction', value: '4.9/5' },
          { label: 'Average load time', value: '30s' },
          { label: 'Support access', value: '24/7' },
          { label: 'Interactions processed', value: '1M+' },
        ],
      },
      footer: {
        title: 'MAIAMMA School Hub',
        description:
          'A premium SaaS experience unifying school workflows with modern, responsive, and secure portals across every role.',
        requestDemo: 'Request a demo',
        trustedBy: 'Trusted by modern schools worldwide.',
        links: [
          { label: 'Features', href: '#features' },
          { label: 'Insights', href: '#stats' },
          { label: 'Privacy', href: '#' },
        ],
        copyright: '© 2026 MAIAMMA School Hub',
      },
    },
    dashboard: {
      shell: {
        title: 'Parent dashboard',
        subtitle: 'Family hub for student success',
        quickActions: {
          label: 'Quick actions',
          homework: 'View homework',
          attendance: 'Attendance details',
          communication: 'Message teacher',
        },
        nav: {
          overview: 'Overview',
          attendance: 'Attendance',
          homework: 'Homework',
          messages: 'Messages',
          security: 'Security',
        },
        helpTitle: 'Need help?',
        helpDescription: 'Chat with our AI parent assistant or contact school support anytime.',
        navigationLabel: 'Navigation',
        schoolLabel: 'School',
        languageLabel: 'Language',
        securityCenter: 'Security center',
        welcomeBack: 'Welcome back,',
      },
      profile: {
        sectionLabel: 'Student profile',
        studentName: 'Salma Malik',
        studentInfo: 'Grade 7 • Section B • Roll #24',
        campus: 'Aurora Heights',
        guardian: 'Primary guardian',
        section: 'Section',
        class: 'Class',
        roll: 'Roll',
      },
      attendanceCard: {
        sectionLabel: 'Attendance overview',
        title: 'Monthly attendance',
        badge: 'Amazing',
        percentLabel: 'Attendance %',
        streakLabel: 'Streak',
        absentLabel: 'Absent',
        trendLabel: 'Trend',
      },
      homeworkCard: {
        sectionLabel: 'Homework center',
        title: 'Today’s tasks',
        itemsLabel: '3 items',
        pendingStatus: 'Pending',
        completedStatus: 'Completed',
        duePrefix: 'Due',
        homeworkItems: [
          { subject: 'Mathematics', title: 'Geometry worksheet', due: 'Today, 5 PM', status: 'Pending' },
          { subject: 'Science', title: 'Plant life cycle report', due: 'Tomorrow, 10 AM', status: 'Pending' },
          { subject: 'English', title: 'Story writing draft', due: 'Friday, 2 PM', status: 'Completed' },
        ],
      },
      kpiCards: [
        { label: 'Pending assignments', value: '2', delta: '+8%', trend: 'Keep the momentum going' },
        { label: 'Completed', value: '5', delta: '+25%', trend: 'Great consistency' },
        { label: 'Upcoming exams', value: '2', delta: '', trend: 'Prep schedule ready' },
      ],
      transportCard: {
        sectionLabel: 'Transport tracking',
        title: 'Live bus status',
        badge: 'On route',
        driverLabel: 'Driver',
        routeLabel: 'Route',
        etaLabel: 'ETA 12 mins',
        nextStopLabel: 'Next stop',
        routeInfoLabel: 'Route',
      },
      aiAssistant: {
        sectionLabel: 'AI parent assistant',
        title: 'Ask anything',
        description:
          'Get guidance on school schedules, academic tips, and event reminders without leaving the dashboard.',
        button: 'Ask the assistant',
        status: 'Ready',
      },
      performanceCard: {
        sectionLabel: 'Academic performance',
        title: 'Recent results',
        badgeLabel: 'Top performer',
        badgeDetail: 'Math & Science',
        infoCards: [
          { title: 'Math', description: 'Strong score in recent test.', highlight: 'A+' },
          { title: 'Science', description: 'Excellent work on projects.', highlight: 'A' },
          { title: 'English', description: 'Steady improvement.', highlight: 'B+' },
          { title: 'Social Studies', description: 'Good comprehension.', highlight: 'A-' },
        ],
        progressTitle: 'Progress',
        progressChange: '+18%',
      },
      communication: {
        sectionLabel: 'Communication center',
        title: 'Teacher & principal messages',
        unreadLabel: '2 unread',
        newLabel: 'New',
        messages: [
          {
            author: 'Ms. Asma',
            role: 'Class teacher',
            text: 'Salma is showing excellent focus on her science project.',
          },
          {
            author: 'Principal Naveed',
            role: 'Principal',
            text: 'School assembly will start at 8:30 AM every Monday.',
          },
        ],
      },
      announcements: {
        sectionLabel: 'School announcements',
        title: 'Today’s notices',
        alertsLabel: '3 alerts',
        notes: [
          {
            title: 'Parent-teacher meeting',
            note: 'June 22 at 4:00 PM in the auditorium.',
            type: 'Event',
          },
          {
            title: 'Summer term fee due',
            note: 'Submit fees by June 30 to avoid late charges.',
            type: 'Notice',
          },
          {
            title: 'Arts festival',
            note: 'Showcase your child’s projects on July 5.',
            type: 'Reminder',
          },
        ],
      },
      fees: {
        sectionLabel: 'Fee management',
        title: 'Account balance',
        dueStatus: 'Due soon',
        paidLabel: 'Paid',
        pendingLabel: 'Pending',
        payNow: 'Pay now',
        downloadReceipt: 'Download receipt',
      },
      marketplace: {
        sectionLabel: 'Marketplace',
        title: 'Featured school gear',
        topPicks: 'Top picks',
        addToCart: 'Add to cart',
        items: [
          {
            name: 'School backpack',
            description: 'Ergonomic design with extra pockets.',
            action: 'Add to cart',
          },
          {
            name: 'Math kit',
            description: 'Complete geometry and measurement set.',
            action: 'Add to cart',
          },
          {
            name: 'Uniform set',
            description: 'Premium school blazer and pants.',
            action: 'Add to cart',
          },
        ],
      },
    },
  },
  hi: {
    nav: {
      features: 'विशेषताएँ',
      portals: 'पोर्टल',
      insights: 'इनसाइट्स',
      language: 'भाषा',
    },
    home: {
      brandLine: 'MAIAMMA स्कूल हब',
      brandSubheading:
        'माता-पिता, छात्रों, शिक्षकों और प्रशासकों के लिए आधुनिक पोर्टलों के साथ प्रीमियम स्कूल प्रबंधन अनुभव।',
      hero: {
        badge: 'भविष्य-तैयार स्कूल हब',
        title: 'एक प्रीमियम शिक्षा प्लेटफ़ॉर्म जो हर स्कूल यात्रा को प्रेरित करता है।',
        description:
          'अचीवमेंट बैज, लर्निंग पाथवे, उपस्थिति streaks और एक आनंदमय कैंपस इकोसिस्टम के साथ छात्रों के अनुभव को आकर्षक बनाएं।',
        primaryCta: 'विशेषताएं देखें',
        secondaryCta: 'इनसाइट्स देखें',
        stats: [
          { label: 'लाइव अपटाइम', value: '99.99%' },
          { label: 'स्कूल जिले', value: '120+' },
          { label: 'छात्र पहुंच', value: '85k+' },
        ],
        panelBadge: 'यूनिफाइड पोर्टल',
        panelTitle: 'हर भूमिका के लिए प्रीमियम डिजिटल अनुभव।',
        panelDescription:
          'उपस्थिति, होमवर्क, एनालिटिक्स, संचार और संचालन तक तेज़ पहुंच, आज के स्कूलों के लिए आधुनिक इंटरफ़ेस के साथ।',
        panelHighlights: [
          { label: 'पोर्टल एक्सेस', value: 'माता-पिता · छात्र · शिक्षक · एडमिन' },
          { label: 'सुरक्षित लॉगिन', value: 'सिंगल साइन-ऑन तैयार' },
          { label: 'रिपोर्ट', value: 'स्वचालित अंतर्दृष्टि' },
        ],
      },
      featureSection: {
        smallLabel: 'मुख्य क्षमताएँ',
        heading: 'स्पीड, स्पष्टता और पैमाने के लिए प्रीमियम स्कूल फीचर।',
        description:
          'एक आधुनिक स्कूल हब जो एक सुरुचिपूर्ण इंटरफ़ेस में उपस्थिति, होमवर्क, रिपोर्ट, घोषणाएं, संचार, इवेंट और परिवहन ट्रैकिंग प्रदान करता है।',
        featureLabel: 'फीचर',
        cardDescription: 'आपके स्कूल समुदाय को संगठित, संलग्न और कुशल बनाए रखने के लिए डिजाइन किया गया।',
        features: [
          'उपस्थिति प्रबंधन',
          'होमवर्क प्रबंधन',
          'परिणाम और रिपोर्ट कार्ड',
          'स्कूल घोषणाएं',
          'माता-पिता संचार',
          'इवेंट प्रबंधन',
          'परिवहन ट्रैकिंग',
        ],
      },
      portalSection: {
        smallLabel: 'पोर्टल',
        heading: 'परिवारों, शिक्षार्थियों, शिक्षकों और प्रशासकों के लिए भूमिका आधारित पोर्टल।',
        description:
          'हर स्कूल भूमिका के लिए एक परिष्कृत अनुभव, अनुकूलित कार्यप्रणालियों और बुद्धिमान काम स्वचालन के साथ।',
        cards: [
          {
            title: 'अभिभावक पोर्टल',
            description:
              'उपस्थिति देखें, घोषणाएँ प्राप्त करें, होमवर्क समीक्षा करें और शिक्षकों के साथ सीधे संपर्क बनाएं।',
            highlights: ['रीयल-टाइम उपस्थिति', 'होमवर्क समीक्षा', 'शिक्षकों को संदेश', 'इवेंट आमंत्रण'],
          },
          {
            title: 'विद्यार्थी पोर्टल',
            description:
              'छात्र असाइनमेंट, ग्रेड, समय सारिणी और स्कूल समाचारों तक मोबाइल-फर्स्ट वर्कफ़्लो के साथ पहुंचते हैं।',
            highlights: ['असाइनमेंट टाइमलाइन', 'ग्रेड ट्रैकर', 'कक्षा घोषणाएं', 'गतिविधि कैलेंडर'],
          },
          {
            title: 'शिक्षक पोर्टल',
            description:
              'शिक्षक पाठ योजना बनाते हैं, उपस्थिति ट्रैक करते हैं, होमवर्क प्रकाशित करते हैं और रिपोर्ट साझा करते हैं।',
            highlights: ['उपस्थिति उपकरण', 'होमवर्क प्रकाशन', 'रिपोर्ट टिप्पणियाँ', 'अभिभावक अपडेट'],
          },
          {
            title: 'स्कूल एडमिन पोर्टल',
            description:
              'प्रशासक कक्षाओं, घोषणाओं, परिवहन और विश्लेषण पर बेहतर निगरानी प्राप्त करते हैं।',
            highlights: ['डैशबोर्ड एनालिटिक्स', 'परिवहन निगरानी', 'घोषणा नियंत्रण', 'सुरक्षित वर्कफ़्लो'],
          },
        ],
      },
      journeySection: {
        smallLabel: 'यात्रा हाइलाइट',
        heading: 'हर स्कूल भूमिका के लिए डिज़ाइन की गई शिक्षा यात्राएं।',
        description:
          'अभिभावक समर्थन से लेकर छात्र विकास और शिक्षक उत्पादकता तक, प्रत्येक यात्रा प्रेरणादायक और सरल बनायी गयी है।',
        journeys: [
          {
            title: 'अभिभावक यात्रा',
            description:
              'उपस्थिति अंतर्दृष्टि, कक्षा अपडेट और पारिवारिक संचार के साथ बच्चों का समर्थन करें।',
            points: ['होमवर्क पारदर्शिता', 'इवेंट आमंत्रण', 'विकास अपडेट', 'पारिवारिक भागीदारी'],
            icon: '🎒',
          },
          {
            title: 'छात्र सीखने की यात्रा',
            description:
              'लर्निंग पाथवे, स्ट्रीक्स और उपलब्धि इनामों के साथ प्रेरणा बनाएं।',
            points: ['स्किल ट्रैकर', 'XP लक्ष्य', 'अचीवमेंट बैज', 'स्टडी स्ट्रीक्स'],
            icon: '🤖',
          },
          {
            title: 'शिक्षक उत्पादकता यात्रा',
            description:
              'पाठ योजना और प्रतिक्रिया को एक सहज वर्कफ़्लो में लाएं, ताकि शिक्षक अधिक समय पढ़ाने में बिता सकें।',
            points: ['स्मार्ट योजना', 'मूल्यांकन प्रवाह', 'अभिभावक फॉलो-अप', 'संसाधन साझा करना'],
            icon: '🧑‍🏫',
          },
          {
            title: 'स्कूल विकास यात्रा',
            description:
              'विश्लेषण, सगाई मीट्रिक और अकादमिक प्रगति के साथ संचालन को रणनीतिक विकास में बदलें।',
            points: ['कैंपस एनालिटिक्स', 'नामांकन संकेत', 'घोषणा पहुंच', 'परिवहन दक्षता'],
            icon: '🏫',
          },
        ],
      },
      insightsSection: {
        smallLabel: 'एक नजर में प्रदर्शन',
        heading: 'हर स्कूल वातावरण के लिए डेटा-आधारित अंतर्दृष्टि।',
        description:
          'परिणामों को मापें, संचार सुधारें, और प्रत्येक पोर्टल में शक्तिशाली विश्लेषण के साथ संचालन को सरल बनाएं।',
        metrics: [
          { label: 'रिपोर्ट भेजी', value: '58k+', accent: 'bg-cyan-400/10 text-cyan-200' },
          { label: 'होमवर्क पूरा', value: '92%', accent: 'bg-violet-500/10 text-violet-200' },
        ],
        stats: [
          { label: 'कुल संतुष्टि', value: '4.9/5' },
          { label: 'औसत लोड समय', value: '30s' },
          { label: 'सहायता पहुंच', value: '24/7' },
          { label: 'इंटरैक्शन संसाधित', value: '1M+' },
        ],
      },
      footer: {
        title: 'MAIAMMA स्कूल हब',
        description:
          'हर भूमिका में आधुनिक, उत्तरदायी और सुरक्षित पोर्टलों के साथ स्कूल वर्कफ़्लो को एकीकृत करने वाला एक प्रीमियम SaaS अनुभव।',
        requestDemo: 'डेमो का अनुरोध करें',
        trustedBy: 'आधुनिक स्कूलों द्वारा विश्वसनीय।',
        links: [
          { label: 'विशेषताएँ', href: '#features' },
          { label: 'इनसाइट्स', href: '#stats' },
          { label: 'गोपनीयता', href: '#' },
        ],
        copyright: '© 2026 MAIAMMA स्कूल हब',
      },
    },
    dashboard: {
      shell: {
        title: 'अभिभावक डैशबोर्ड',
        subtitle: 'छात्र सफलता के लिए फैमिली हब',
        quickActions: {
          label: 'त्वरित क्रियाएं',
          homework: 'होमवर्क देखें',
          attendance: 'उपस्थिति विवरण',
          communication: 'शिक्षक को संदेश',
        },
        nav: {
          overview: 'ओवरव्यू',
          attendance: 'उपस्थिति',
          homework: 'होमवर्क',
          messages: 'संदेश',
          security: 'सुरक्षा',
        },
        helpTitle: 'मदद चाहिए?',
        helpDescription: 'हमारे AI अभिभावक सहायक से चैट करें या किसी भी समय स्कूल समर्थन से संपर्क करें।',
        navigationLabel: 'नेविगेशन',
        schoolLabel: 'स्कूल',
        languageLabel: 'भाषा',
        securityCenter: 'सुरक्षा केंद्र',
        welcomeBack: 'फिर से स्वागत है,',
      },
      profile: {
        sectionLabel: 'छात्र प्रोफ़ाइल',
        studentName: 'सलमा मलिक',
        studentInfo: 'कक्षा 7 • सेक्शन B • रोल #24',
        campus: 'ऑरोरा हाइट्स',
        guardian: 'प्राथमिक अभिभावक',
        section: 'सेक्शन',
        class: 'कक्षा',
        roll: 'रोल',
      },
      attendanceCard: {
        sectionLabel: 'उपस्थिति अवलोकन',
        title: 'मासिक उपस्थिति',
        badge: 'शानदार',
        percentLabel: 'उपस्थिति %',
        streakLabel: 'स्ट्रीक',
        absentLabel: 'अनुपस्थित',
        trendLabel: 'रुझान',
      },
      homeworkCard: {
        sectionLabel: 'होमवर्क केंद्र',
        title: 'आज के कार्य',
        itemsLabel: '3 आइटम',
        pendingStatus: 'लंबित',
        completedStatus: 'पूरा हुआ',
        duePrefix: 'देय',
        homeworkItems: [
          { subject: 'गणित', title: 'ज्यामिति वर्कशीट', due: 'आज, शाम 5 बजे', status: 'लंबित' },
          { subject: 'विज्ञान', title: 'पौध जीवन चक्र रिपोर्ट', due: 'कल, सुबह 10 बजे', status: 'लंबित' },
          { subject: 'अंग्रेजी', title: 'कहानी लेखन ड्राफ्ट', due: 'शुक्रवार, दोपहर 2 बजे', status: 'पूरा हुआ' },
        ],
      },
      kpiCards: [
        { label: 'लंबित असाइनमेंट', value: '2', delta: '+8%', trend: 'गतिविधि बनाए रखें' },
        { label: 'पूरा हुआ', value: '5', delta: '+25%', trend: 'उत्कृष्ट निरंतरता' },
        { label: 'आगामी परीक्षाएं', value: '2', delta: '', trend: 'तैयारी शेड्यूल तैयार' },
      ],
      transportCard: {
        sectionLabel: 'परिवहन ट्रैकिंग',
        title: 'लाइव बस स्थिति',
        badge: 'रास्ते पर',
        driverLabel: 'ड्राइवर',
        routeLabel: 'रूट',
        etaLabel: 'ETA 12 मिनिट',
        nextStopLabel: 'अगला स्टॉप',
        routeInfoLabel: 'रूट',
      },
      aiAssistant: {
        sectionLabel: 'एआई अभिभावक सहायक',
        title: 'कुछ भी पूछें',
        description:
          'स्कूल अनुसूची, शैक्षणिक सुझाव और इवेंट अनुस्मारक पर मार्गदर्शन प्राप्त करें बिना डैशबोर्ड छोड़े।',
        button: 'सहायक से पूछें',
        status: 'तैयार',
      },
      performanceCard: {
        sectionLabel: 'शैक्षिक प्रदर्शन',
        title: 'हाल के परिणाम',
        badgeLabel: 'शीर्ष प्रदर्शनकर्ता',
        badgeDetail: 'गणित और विज्ञान',
        infoCards: [
          { title: 'गणित', description: 'हाल के टेस्ट में मजबूत स्कोर।', highlight: 'A+' },
          { title: 'विज्ञान', description: 'परियोजनाओं में उत्कृष्ट कार्य।', highlight: 'A' },
          { title: 'अंग्रेजी', description: 'स्थिर सुधार।', highlight: 'B+' },
          { title: 'सामाजिक अध्ययन', description: 'अच्छी समझ।', highlight: 'A-' },
        ],
        progressTitle: 'प्रगति',
        progressChange: '+18%',
      },
      communication: {
        sectionLabel: 'संचार केंद्र',
        title: 'शिक्षक और प्रिंसिपल संदेश',
        unreadLabel: '2 अघोषित',
        newLabel: 'नया',
        messages: [
          {
            author: 'सुश्री अस्मा',
            role: 'कक्षा शिक्षिका',
            text: 'सलमा अपनी विज्ञान परियोजना पर उत्कृष्ट फोकस दिखा रही है।',
          },
          {
            author: 'प्रधानाचार्य नवेद',
            role: 'प्रधानाचार्य',
            text: 'विद्यालय की सभा हर सोमवार सुबह 8:30 बजे शुरू होगी।',
          },
        ],
      },
      announcements: {
        sectionLabel: 'स्कूल घोषणाएं',
        title: 'आज के नोटिस',
        alertsLabel: '3 अलर्ट',
        notes: [
          {
            title: 'अभिभावक-शिक्षक बैठक',
            note: 'ऑडिटोरियम में 22 जून को शाम 4:00 बजे।',
            type: 'इवेंट',
          },
          {
            title: 'गर्मी अवधि की फीस देय',
            note: 'लेट चार्ज से बचने के लिए 30 जून तक फीस जमा करें।',
            type: 'नोटिस',
          },
          {
            title: 'कला महोत्सव',
            note: '5 जुलाई को अपने बच्चे की परियोजनाएं प्रदर्शित करें।',
            type: 'रिमाइंडर',
          },
        ],
      },
      fees: {
        sectionLabel: 'शुल्क प्रबंधन',
        title: 'खाता शेष',
        dueStatus: 'जल्द देय',
        paidLabel: 'भुगतान किया गया',
        pendingLabel: 'लंबित',
        payNow: 'अब भुगतान करें',
        downloadReceipt: 'रसीद डाउनलोड करें',
      },
      marketplace: {
        sectionLabel: 'मार्केटप्लेस',
        title: 'प्रसिद्ध स्कूल गियर',
        topPicks: 'शीर्ष चयन',
        addToCart: 'कार्ट में जोड़ें',
        items: [
          {
            name: 'स्कूल बैकपैक',
            description: 'अतिरिक्त पॉकेट के साथ एर्गोनोमिक डिज़ाइन।',
            action: 'कार्ट में जोड़ें',
          },
          {
            name: 'मैथ किट',
            description: 'पूर्ण ज्यामिति और मापन सेट।',
            action: 'कार्ट में जोड़ें',
          },
          {
            name: 'यूनिफ़ॉर्म सेट',
            description: 'प्रीमियम स्कूल ब्लेज़र और पैंट।',
            action: 'कार्ट में जोड़ें',
          },
        ],
      },
    },
  },
  mr: {
    nav: {
      features: 'वैशिष्ट्ये',
      portals: 'पोर्टल',
      insights: 'माहिती',
      language: 'भाषा',
    },
    home: {
      brandLine: 'MAIAMMA स्कूल हब',
      brandSubheading:
        'पालक, विद्यार्थी, शिक्षक आणि प्रशासकांसाठी आधुनिक पोर्टलसह प्रीमियम स्कूल व्यवस्थापन अनुभव।',
      hero: {
        badge: 'भविष्यात तयार स्कूल हब',
        title: 'एक प्रीमियम शिक्षण प्लॅटफॉर्म जे प्रत्येक शाळा प्रवासाला प्रेरणा देते.',
        description:
          'उपलब्धी बॅज, शिक्षण मार्ग, उपस्थिती स्ट्रीक्स आणि आनंददायी कॅम्पस इकोसिस्टमसह विद्यार्थ्यांचा अनुभव आकर्षक बनवा.',
        primaryCta: 'वैशिष्ट्ये पाहा',
        secondaryCta: 'माहिती पाहा',
        stats: [
          { label: 'लाइव्ह अपटाइम', value: '99.99%' },
          { label: 'शाळा जिल्हे', value: '120+' },
          { label: 'विद्यार्थी पोहोच', value: '85k+' },
        ],
        panelBadge: 'एकत्रित पोर्टल',
        panelTitle: 'प्रत्येक भूमिकेसाठी प्रीमियम डिजिटल अनुभव.',
        panelDescription:
          'उपस्थिती, होमवर्क, विश्लेषण, संवाद आणि ऑपरेशन्सपर्यंत जलद प्रवेश आधुनिक इंटरफेससह.',
        panelHighlights: [
          { label: 'पोर्टल प्रवेश', value: 'पालक · विद्यार्थी · शिक्षक · प्रशासक' },
          { label: 'सुरक्षित लॉगिन', value: 'सिंगल साइन-ऑन तयार' },
          { label: 'रिपोर्ट्स', value: 'स्वयंचलित अंतर्दृष्टी' },
        ],
      },
      featureSection: {
        smallLabel: 'मुख्य क्षमता',
        heading: 'गती, स्पष्टता आणि प्रमाणासाठी प्रीमियम शाळा वैशिष्ट्ये.',
        description:
          'एक आधुनिक स्कूल हब जो उपस्थिती, होमवर्क, अहवाल, घोषणा, संवाद, कार्यक्रम आणि वाहतूक ट्रॅकिंग एक स्टायलिश इंटरफेसमध्ये देते.',
        featureLabel: 'वैशिष्ट्य',
        cardDescription: 'आपल्या शाळा समुदायाला एकसंध, गुंतवणूकदार आणि कार्यक्षम ठेवण्यासाठी डिझाइन केले.',
        features: [
          'उपस्थिती व्यवस्थापन',
          'होमवर्क व्यवस्थापन',
          'परिणाम आणि रिपोर्ट कार्ड',
          'शाळा घोषणा',
          'पालक संवाद',
          'इव्हेंट व्यवस्थापन',
          'वाहतूक ट्रॅकिंग',
        ],
      },
      portalSection: {
        smallLabel: 'पोर्टल',
        heading: 'कुटुंब, शिकणारे, शिक्षक आणि प्रशासकांसाठी भूमिका-आधारित पोर्टल.',
        description:
          'प्रत्येक शाळा भूमिकेसाठी एका परिष्कृत अनुभवासह, सानुकूलित वर्कफ्लो आणि बुद्धिमान कार्य स्वयंचलन.',
        cards: [
          {
            title: 'पालक पोर्टल',
            description:
              'उपस्थिती देखील पहा, घोषणा मिळवा, होमवर्क पुनरावलोकन करा आणि शिक्षकांशी थेट संवाद करा.',
            highlights: ['रिअल-टाइम उपस्थिती', 'होमवर्क पुनरावलोकन', 'शिक्षकांना संदेश', 'कार्यक्रम आमंत्रणे'],
          },
          {
            title: 'विद्यार्थी पोर्टल',
            description:
              'विद्यार्थी असाइनमेंट, ग्रेड, वर्ग वेळापत्रक आणि शाळेतील बातम्यांपर्यंत मोबाइल-प्रथम वर्कफ्लोसह पोहोचतात.',
            highlights: ['असाइनमेंट टाईमलाइन', 'ग्रेड ट्रॅकर', 'वर्ग घोषणा', 'क्रियाकलाप कॅलेंडर'],
          },
          {
            title: 'शिक्षक पोर्टल',
            description:
              'शिक्षक धडा योजना तयार करतात, उपस्थिती ट्रॅक करतात, होमवर्क प्रकाशित करतात आणि अहवाल शेअर करतात.',
            highlights: ['उपस्थिती साधने', 'होमवर्क प्रकाशन', 'रिपोर्ट टिप्पण्या', 'पालक अद्यतने'],
          },
          {
            title: 'शाळा प्रशासक पोर्टल',
            description:
              'प्रशासक वर्ग, घोषणा, वाहतूक आणि विश्लेषणांवर अधिक नियंत्रण मिळवतात.',
            highlights: ['डॅशबोर्ड विश्लेषण', 'वाहतूक मॉनिटरींग', 'घोषणा नियंत्रण', 'सुरक्षित वर्कफ्लो'],
          },
        ],
      },
      journeySection: {
        smallLabel: 'प्रवास हायलाइट',
        heading: 'प्रत्येक शाळा भूमिकेसाठी डिझाइन केलेले शिक्षण प्रवास.',
        description:
          'पालक समर्थनापासून विद्यार्थी वाढ आणि शिक्षक उत्पादकतेपर्यंत, प्रत्येक प्रवास प्रेरणादायी आणि सोपा आहे.',
        journeys: [
          {
            title: 'पालक प्रवास',
            description:
              'उपस्थिती अंतर्दृष्टी, वर्ग अद्यतने आणि कुटुंबासाठी संवाद यांचा पाठिंबा द्या.',
            points: ['होमवर्क पारदर्शकता', 'कार्यक्रम आमंत्रणे', 'वाढीचे अद्यतन', 'कुटुंब सहभाग'],
            icon: '🎒',
          },
          {
            title: 'विद्यार्थी शिकण्याचा प्रवास',
            description:
              'लर्निंग पाथवे, स्ट्रीक्स आणि उपलब्धी बक्षिसांसह प्रेरणा निर्माण करा.',
            points: ['कौशल्य ट्रॅकर', 'XP लक्ष्य', 'अचीवमेंट बॅज', 'अभ्यास स्ट्रीक्स'],
            icon: '🤖',
          },
          {
            title: 'शिक्षक उत्पादकता प्रवास',
            description:
              'धडा योजना आणि अभिप्राय एका सहज वर्कफ्लोमध्ये आणा.',
            points: ['स्मार्ट योजना', 'मूल्यमापन प्रवाह', 'पालक फॉलो-अप', 'संसाधन शेअरिंग'],
            icon: '🧑‍🏫',
          },
          {
            title: 'शाळा वाढीचा प्रवास',
            description:
              'विश्लेषण, संलग्नता मेट्रिक्स आणि शैक्षणिक प्रगतीसह ऑपरेशन्स वाढीस जातात.',
            points: ['कॅम्पस विश्लेषण', 'नोंदणी संकेत', 'घोषणा पोहोच', 'वाहतूक कार्यक्षमता'],
            icon: '🏫',
          },
        ],
      },
      insightsSection: {
        smallLabel: 'एक नजर कामगिरी',
        heading: 'प्रत्येक शाळा वातावरणासाठी डेटा-आधारित अंतर्दृष्टी.',
        description:
          'परिणाम मोजा, संवाद सुधारित करा आणि प्रत्येक पोर्टलमध्ये शक्तिशाली विश्लेषणाने ऑपरेशन्स सुलभ करा.',
        metrics: [
          { label: 'रिपोर्ट पाठविले', value: '58k+', accent: 'bg-cyan-400/10 text-cyan-200' },
          { label: 'होमवर्क पूर्ण', value: '92%', accent: 'bg-violet-500/10 text-violet-200' },
        ],
        stats: [
          { label: 'एकूण समाधान', value: '4.9/5' },
          { label: 'सरासरी लोड वेळ', value: '30s' },
          { label: 'समर्थन प्रवेश', value: '24/7' },
          { label: 'इंटरॅक्शन प्रक्रिया', value: '1M+' },
        ],
      },
      footer: {
        title: 'MAIAMMA स्कूल हब',
        description:
          'प्रत्येक भूमिकेसाठी आधुनिक, प्रतिसादक्षम आणि सुरक्षित पोर्टलसह शाळा वर्कफ्लो एकत्र करणारा एक प्रीमियम SaaS अनुभव.',
        requestDemo: 'डेमोची विनंती करा',
        trustedBy: 'आधुनिक शाळांकडून विश्वासार्ह.',
        links: [
          { label: 'वैशिष्ट्ये', href: '#features' },
          { label: 'माहिती', href: '#stats' },
          { label: 'गोपनीयता', href: '#' },
        ],
        copyright: '© 2026 MAIAMMA स्कूल हब',
      },
    },
    dashboard: {
      shell: {
        title: 'पालक डॅशबोर्ड',
        subtitle: 'विद्यार्थी यशासाठी कुटुंब हब',
        quickActions: {
          label: 'त्वरीत क्रिया',
          homework: 'होमवर्क पहा',
          attendance: 'उपस्थिती तपशील',
          communication: 'शिक्षकांना संदेश',
        },
        nav: {
          overview: 'ओव्हरव्ह्यू',
          attendance: 'उपस्थिती',
          homework: 'होमवर्क',
          messages: 'संदेश',
          security: 'सुरक्षा',
        },
        helpTitle: 'मदतीची गरज?',
        helpDescription: 'आमच्या AI पालक सहाय्यकाशी चॅट करा किंवा कोणत्याही वेळी शाळा समर्थनाशी संपर्क करा.',
        navigationLabel: 'नेव्हिगेशन',
        schoolLabel: 'शाळा',
        languageLabel: 'भाषा',
        securityCenter: 'सुरक्षा केंद्र',
        welcomeBack: 'पुन्हा स्वागत आहे,',
      },
      profile: {
        sectionLabel: 'विद्यार्थी प्रोफाइल',
        studentName: 'सलमा मलिक',
        studentInfo: 'इयत्ता 7 • विभाग B • रोल #24',
        campus: 'ऑरोरा हाइट्स',
        guardian: 'प्राथमिक पालक',
        section: 'विभाग',
        class: 'इयत्ता',
        roll: 'रोल',
      },
      attendanceCard: {
        sectionLabel: 'उपस्थिती आढावा',
        title: 'मासिक उपस्थिती',
        badge: 'उत्कृष्ट',
        percentLabel: 'उपस्थिती %',
        streakLabel: 'स्ट्रीक',
        absentLabel: 'अनुपस्थित',
        trendLabel: 'क्षण',
      },
      homeworkCard: {
        sectionLabel: 'होमवर्क केंद्र',
        title: 'आजची कार्ये',
        itemsLabel: '3 आयटम',
        pendingStatus: 'प्रलंबित',
        completedStatus: 'पूर्ण झाले',
        duePrefix: 'देय',
        homeworkItems: [
          { subject: 'गणित', title: 'ज्यामिती वर्कशीट', due: 'आज, सायं 5 वाजता', status: 'प्रलंबित' },
          { subject: 'विज्ञान', title: 'वनस्पती जीवनचक्र अहवाल', due: 'उद्या, सकाळी 10 वाजता', status: 'प्रलंबित' },
          { subject: 'इंग्रजी', title: 'कथा लेखन मसुदा', due: 'शुक्रवार, दुपारी 2 वाजता', status: 'पूर्ण झाले' },
        ],
      },
      kpiCards: [
        { label: 'प्रलंबित असाइनमेंट', value: '2', delta: '+8%', trend: 'गती ठेवा' },
        { label: 'पूर्ण झाले', value: '5', delta: '+25%', trend: 'उत्कृष्ट सातत्य' },
        { label: 'आगामी परीक्षा', value: '2', delta: '', trend: 'तयारी वेळापत्रक तयार' },
      ],
      transportCard: {
        sectionLabel: 'परिवहन ट्रॅकिंग',
        title: 'लाइव्ह बस स्थिती',
        badge: 'मार्गावर',
        driverLabel: 'चालक',
        routeLabel: 'मार्ग',
        etaLabel: 'ETA 12 मिनिटे',
        nextStopLabel: 'पुढील थांबा',
        routeInfoLabel: 'मार्ग',
      },
      aiAssistant: {
        sectionLabel: 'एआय पालक सहाय्यक',
        title: 'काहीही विचारा',
        description:
          'शाळा वेळापत्रक, शैक्षणिक टिप्स आणि घटना स्मरणांवर मार्गदर्शन मिळवा, डॅशबोर्ड सोडण्याशिवाय.',
        button: 'सहाय्यकाला विचारा',
        status: 'तयार',
      },
      performanceCard: {
        sectionLabel: 'शैक्षणिक कामगिरी',
        title: 'अलीकडील निकाल',
        badgeLabel: 'टॉप प्रदर्शनकर्ता',
        badgeDetail: 'गणित आणि विज्ञान',
        infoCards: [
          { title: 'गणित', description: 'अलीकडील चाचणीत मजबूत गुण.', highlight: 'A+' },
          { title: 'विज्ञान', description: 'प्रकल्पांमध्ये उत्कृष्ट कार्य.', highlight: 'A' },
          { title: 'इंग्रजी', description: 'सातत्यपूर्ण सुधारणा.', highlight: 'B+' },
          { title: 'सामाजिक अभ्यास', description: 'चांगली समज.', highlight: 'A-' },
        ],
        progressTitle: 'प्रगती',
        progressChange: '+18%',
      },
      communication: {
        sectionLabel: 'संचार केंद्र',
        title: 'शिक्षक आणि प्रिन्सिपल संदेश',
        unreadLabel: '2 न वाचलेले',
        newLabel: 'नवे',
        messages: [
          {
            author: 'सुश्री असमा',
            role: 'वर्ग शिक्षक',
            text: 'सलमा तिच्या विज्ञान प्रकल्पावर उत्कृष्ट लक्ष देत आहे.',
          },
          {
            author: 'प्रधानाध्यापक नवेद',
            role: 'प्रधानाध्यापक',
            text: 'शाळेची सभा प्रत्येक सोमवार सकाळी 8:30 वाजता सुरू होईल.',
          },
        ],
      },
      announcements: {
        sectionLabel: 'शाळा घोषणा',
        title: 'आजचे नोटिस',
        alertsLabel: '3 अलर्ट',
        notes: [
          {
            title: 'अभिभावक-शिक्षक मीटिंग',
            note: 'ऑडिटोरियममध्ये 22 जून रोजी सायं 4:00 वाजता.',
            type: 'इव्हेंट',
          },
          {
            title: 'उन्हाळी सत्र फी देय',
            note: 'उशीरा शुल्क टाळण्यासाठी 30 जूनपर्यंत फी जमा करा.',
            type: 'नोटिस',
          },
          {
            title: 'कला महोत्सव',
            note: '5 जुलैला आपल्या मुलाच्या प्रोजेक्ट्स प्रदर्शित करा.',
            type: 'रिमाइंडर',
          },
        ],
      },
      fees: {
        sectionLabel: 'फी व्यवस्थापन',
        title: 'खाते शिल्लक',
        dueStatus: 'लवकर देय',
        paidLabel: 'भरणा झाला',
        pendingLabel: 'प्रलंबित',
        payNow: 'आता भरा',
        downloadReceipt: 'पावती डाउनलोड करा',
      },
      marketplace: {
        sectionLabel: 'मार्केटप्लेस',
        title: 'आव्हानात्मक शाळेचे साहित्य',
        topPicks: 'टॉप निवडी',
        addToCart: 'कार्टमध्ये जोडा',
        items: [
          {
            name: 'शाळा बॅकपॅक',
            description: 'अतिरिक्त पाकीटांसह एर्गोनॉमिक डिझाइन.',
            action: 'कार्टमध्ये जोडा',
          },
          {
            name: 'गणित किट',
            description: 'पूर्ण ज्यामिती आणि मापन संच.',
            action: 'कार्टमध्ये जोडा',
          },
          {
            name: 'युनिफॉर्म सेट',
            description: 'प्रीमियम स्कूल ब्लेझर आणि पँट.',
            action: 'कार्टमध्ये जोडा',
          },
        ],
      },
    },
  },
};
