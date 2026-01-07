// Game Data
const gameData = {
    currentStage: 1,
    totalStages: 5,
    resources: 50000,
    impactScore: 0,
    communityTrust: 50,
    timeRemaining: 12,
    selectedObservation: null,
    selectedOption: null,
    decisionsMade: 0,
    totalLivesTouched: 0,
    sustainabilityScore: 50,
    
    observations: [
        {
            id: 1,
            title: "Youth Unemployment Crisis",
            description: "35% of young adults (18-25) in the community are unemployed, leading to increased poverty and social issues.",
            category: "critical",
            icon: "fas fa-user-graduate",
            affectedPopulation: "12,000",
            urgency: "High",
            costToAddress: 25000,
            potentialImpact: 85,
            options: [
                {
                    id: "1a",
                    title: "Tech Skills Bootcamp",
                    description: "Launch intensive 3-month coding and digital skills training program for 500 youth.",
                    cost: 20000,
                    time: 4,
                    impact: 75,
                    sustainability: 80,
                    risk: 30,
                    pros: ["Creates employable skills", "Partnerships with tech companies", "High scalability"],
                    cons: ["High initial cost", "Requires tech infrastructure", "May not reach most vulnerable"]
                },
                {
                    id: "1b",
                    title: "Local Business Apprenticeships",
                    description: "Create apprenticeship program with 50 local businesses to provide on-job training.",
                    cost: 15000,
                    time: 6,
                    impact: 65,
                    sustainability: 90,
                    risk: 20,
                    pros: ["Direct job placement", "Builds local economy", "Sustainable model"],
                    cons: ["Limited scale initially", "Dependent on business participation", "Longer time to impact"]
                },
                {
                    id: "1c",
                    title: "Entrepreneurship Incubator",
                    description: "Establish startup incubator with seed funding for youth-led business ideas.",
                    cost: 30000,
                    time: 8,
                    impact: 90,
                    sustainability: 70,
                    risk: 50,
                    pros: ["Creates job creators", "High potential returns", "Innovation focus"],
                    cons: ["High risk", "Requires business expertise", "Long gestation period"]
                }
            ]
        },
        {
            id: 2,
            title: "Food Insecurity",
            description: "1 in 5 families struggle with regular access to nutritious food, affecting children's development.",
            category: "critical",
            icon: "fas fa-apple-alt",
            affectedPopulation: "8,500",
            urgency: "High",
            costToAddress: 20000,
            potentialImpact: 90,
            options: [
                {
                    id: "2a",
                    title: "Community Garden Network",
                    description: "Establish 10 community gardens with training on sustainable agriculture.",
                    cost: 12000,
                    time: 3,
                    impact: 70,
                    sustainability: 95,
                    risk: 15,
                    pros: ["Builds self-reliance", "Educational opportunity", "Environmental benefits"],
                    cons: ["Seasonal limitations", "Requires land access", "Slow initial yield"]
                },
                {
                    id: "2b",
                    title: "Food Rescue Program",
                    description: "Partner with supermarkets to rescue surplus food for distribution to families in need.",
                    cost: 8000,
                    time: 2,
                    impact: 60,
                    sustainability: 70,
                    risk: 10,
                    pros: ["Immediate impact", "Reduces food waste", "Low cost per person"],
                    cons: ["Logistics intensive", "Dependent on donations", "Not a long-term solution"]
                },
                {
                    id: "2c",
                    title: "Nutrition Education Centers",
                    description: "Create 5 centers providing cooking classes and nutrition education for families.",
                    cost: 18000,
                    time: 5,
                    impact: 80,
                    sustainability: 85,
                    risk: 25,
                    pros: ["Long-term behavior change", "Health improvements", "Empowers families"],
                    cons: ["Requires trained staff", "Cultural adaptation needed", "Slow to show results"]
                }
            ]
        },
        {
            id: 3,
            title: "Digital Divide",
            description: "40% of households lack reliable internet access, limiting education and economic opportunities.",
            category: "important",
            icon: "fas fa-wifi",
            affectedPopulation: "15,000",
            urgency: "Medium",
            costToAddress: 35000,
            potentialImpact: 75,
            options: [
                {
                    id: "3a",
                    title: "Community WiFi Hotspots",
                    description: "Install free public WiFi in 20 key community locations.",
                    cost: 25000,
                    time: 4,
                    impact: 65,
                    sustainability: 75,
                    risk: 20,
                    pros: ["Immediate access", "Low maintenance", "Serves many people"],
                    cons: ["Limited to hotspots", "Security concerns", "Ongoing costs"]
                },
                {
                    id: "3b",
                    title: "Device Lending Library",
                    description: "Create lending program for laptops/tablets with digital literacy training.",
                    cost: 30000,
                    time: 5,
                    impact: 80,
                    sustainability: 85,
                    risk: 30,
                    pros: ["Provides hardware access", "Skills development", "Flexible use"],
                    cons: ["High initial cost", "Device maintenance", "Risk of damage/loss"]
                },
                {
                    id: "3c",
                    title: "Digital Literacy Centers",
                    description: "Establish 3 centers with computers and training programs for all ages.",
                    cost: 20000,
                    time: 6,
                    impact: 70,
                    sustainability: 90,
                    risk: 15,
                    pros: ["Comprehensive education", "Community gathering space", "Long-term impact"],
                    cons: ["Space requirements", "Need for volunteers", "Slow initial adoption"]
                }
            ]
        },
        {
            id: 4,
            title: "Mental Health Support Gap",
            description: "Limited access to mental health services, with waiting lists over 6 months for counseling.",
            category: "important",
            icon: "fas fa-brain",
            affectedPopulation: "6,000",
            urgency: "Medium",
            costToAddress: 18000,
            potentialImpact: 85,
            options: [
                {
                    id: "4a",
                    title: "Telehealth Counseling",
                    description: "Implement virtual counseling platform with licensed therapists.",
                    cost: 15000,
                    time: 3,
                    impact: 75,
                    sustainability: 80,
                    risk: 25,
                    pros: ["Overcomes location barriers", "Scalable", "Confidential"],
                    cons: ["Requires tech access", "Some prefer in-person", "Licensing limitations"]
                },
                {
                    id: "4b",
                    title: "Peer Support Network",
                    description: "Train and deploy 50 community members as peer mental health supporters.",
                    cost: 10000,
                    time: 4,
                    impact: 70,
                    sustainability: 95,
                    risk: 20,
                    pros: ["Cultural relevance", "Builds community capacity", "Low stigma"],
                    cons: ["Not professional care", "Training intensive", "Burnout risk"]
                },
                {
                    id: "4c",
                    title: "School-Based Programs",
                    description: "Implement mental health education and support in 10 local schools.",
                    cost: 22000,
                    time: 6,
                    impact: 85,
                    sustainability: 90,
                    risk: 15,
                    pros: ["Early intervention", "Reaches youth", "Preventative approach"],
                    cons: ["School cooperation needed", "Parent consent required", "Long-term commitment"]
                }
            ]
        }
    ],
    
    achievements: [
        { score: 100, title: "Community Catalyst", message: "You've sparked meaningful change!" },
        { score: 250, title: "Impact Innovator", message: "Your creative solutions are transforming lives!" },
        { score: 500, title: "Change Champion", message: "You're building a better future for all!" },
        { score: 750, title: "Social Visionary", message: "Your leadership is inspiring systemic change!" },
        { score: 1000, title: "Transformational Leader", message: "You've created lasting, scalable impact!" }
    ]
};