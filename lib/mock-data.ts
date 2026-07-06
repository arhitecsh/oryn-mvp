import type {
  AgencyAssignment,
  FollowUp,
  ModeOption,
  MoneyRecord,
  MoneySnapshot,
  Person,
  PortfolioItem,
  UserProfile,
  WorkItem
} from "./types";

export const userProfile: UserProfile = {
  id: "user-valeriy",
  name: "Valeriy",
  role: "Model / Creative",
  location: "Istanbul / Milan / Paris",
  monthlyTarget: 5000
};

export const modeOptions: ModeOption[] = [
  {
    id: "model",
    title: "Model",
    labels: ["Castings", "Options", "Bookings", "Usage", "Agency commission"],
    sampleLine: "Track castings, bookings, usage and payment terms."
  },
  {
    id: "creator",
    title: "Creator / Influencer",
    labels: ["Brand deals", "Deliverables", "Approvals", "Posting dates"],
    sampleLine: "Track deal stages, approvals, posting dates and deliverables."
  },
  {
    id: "photographer",
    title: "Photographer",
    labels: ["Shoots", "Clients", "Retainers", "Licensing"],
    sampleLine: "Track shoots, estimates, licenses and delivery dates."
  },
  {
    id: "stylist",
    title: "Stylist",
    labels: ["Pulls", "Fittings", "Returns", "Editorials"],
    sampleLine: "Track pulls, shoot days, returns and production loops."
  },
  {
    id: "freelancer",
    title: "Freelancer",
    labels: ["Projects", "Clients", "Invoices", "Deadlines"],
    sampleLine: "Track clients, invoices, deadlines and follow-ups."
  },
  {
    id: "team",
    title: "Small team",
    labels: ["Assignments", "Owners", "Approvals", "Payments"],
    sampleLine: "Track work across a small creative team."
  }
];

export const initialMoney: MoneySnapshot = {
  currentBalance: 4200,
  monthlyTarget: 5000,
  confirmed: 2850,
  expected: 1260,
  pending: 1910,
  paid: 1590,
  overdue: 840
};

export const initialWorkItems: WorkItem[] = [
  {
    id: "zara-ecom",
    title: "Zara Ecom",
    type: "Casting",
    segment: "Model / E-commerce",
    client: "Zara Production",
    personId: "zara-production",
    status: "Option",
    date: "Tomorrow",
    time: "11:30",
    rate: "TBC",
    gross: 0,
    net: 0,
    currency: "USD",
    location: "Location TBC",
    usage: "E-commerce",
    risks: ["Location missing", "Call time needs confirmation"],
    missingFields: ["Exact location", "Rate"],
    nextActions: ["Confirm call time", "Prepare digitals"],
    paymentStatus: "Expected",
    followUpDate: "Today",
    confidence: "Medium",
    sourceChannel: "Telegram forward",
    sourceSnippet: "Casting tomorrow 11:30 for Zara ecom. Location and rate to follow.",
    notes: "Bring updated digitals and simple black look."
  },
  {
    id: "beymen-booking",
    title: "Beymen Booking",
    type: "Confirmed booking",
    segment: "Model / Fashion",
    client: "Beymen",
    personId: "dilek",
    status: "Confirmed",
    date: "Jul 3-5",
    time: "Call time missing",
    rate: "$420/day",
    gross: 1260,
    net: 1008,
    currency: "USD",
    location: "Vadistanbul",
    usage: "Unknown",
    risks: [
      "Usage not confirmed",
      "Call time missing",
      "Blocks three days",
      "Payment terms unclear"
    ],
    missingFields: ["Usage", "Call time", "Payment terms"],
    nextActions: ["Ask usage", "Ask call time", "Confirm payment terms"],
    paymentStatus: "Expected",
    followUpDate: "Tomorrow",
    confidence: "High",
    sourceChannel: "WhatsApp screenshot",
    sourceSnippet: "Beymen confirmed 3 days, 420/day. Usage and final call time still missing.",
    notes: "Agent: Dilek. Three day booking. Agency commission is 20%."
  },
  {
    id: "mavi-campaign",
    title: "Mavi Campaign",
    type: "Campaign",
    segment: "Model / Fashion",
    client: "Mavi Team",
    personId: "mavi-team",
    status: "Confirmed",
    date: "Friday",
    time: "08:00",
    rate: "$590",
    gross: 590,
    net: 472,
    currency: "USD",
    location: "Studio 42",
    usage: "Campaign social",
    risks: [],
    missingFields: [],
    nextActions: ["Review call sheet"],
    paymentStatus: "Expected",
    followUpDate: "Friday",
    confidence: "High",
    sourceChannel: "Email",
    sourceSnippet: "Call sheet attached. Friday 08:00, Studio 42, campaign social usage.",
    notes: "Call sheet received."
  },
  {
    id: "shooting-istanbul",
    title: "Shooting Istanbul",
    type: "Completed shoot",
    segment: "Model / E-commerce",
    client: "Istanbul Studio",
    personId: "istanbul-studio",
    status: "Done",
    date: "Last month",
    time: "Closed",
    rate: "$840",
    gross: 840,
    net: 840,
    currency: "USD",
    location: "Istanbul",
    usage: "E-commerce",
    risks: ["Fee overdue"],
    missingFields: ["Payment date"],
    nextActions: ["Ask fee timing"],
    paymentStatus: "Overdue",
    followUpDate: "Today",
    confidence: "High",
    sourceChannel: "Booking note",
    sourceSnippet: "Shooting Istanbul is complete. Fee is still unpaid after 24 days.",
    notes: "Fee is 24 days overdue."
  },
  {
    id: "creator-brand-deal",
    title: "Creator Brand Deal",
    type: "Brand deal",
    segment: "Creator / Social",
    client: "Beauty Studio",
    personId: "selin",
    status: "Waiting",
    date: "Next week",
    time: "Post date TBC",
    rate: "$650",
    gross: 650,
    net: 650,
    currency: "USD",
    location: "Remote",
    usage: "Social post",
    risks: ["Approval pending", "Post date missing"],
    missingFields: ["Post date", "Approval window"],
    nextActions: ["Request approval window"],
    paymentStatus: "Pending",
    followUpDate: "Tomorrow",
    confidence: "Medium",
    sourceChannel: "Instagram DM",
    sourceSnippet: "Beauty Studio wants one Reel and stories next week. Approval timing not confirmed.",
    notes: "Waiting for approval on content concept."
  },
  {
    id: "portfolio-shoot",
    title: "Portfolio Shoot",
    type: "Test shoot",
    segment: "Portfolio",
    client: "Polina",
    personId: "polina",
    status: "Done",
    date: "Jun 19",
    time: "Complete",
    rate: "$0",
    gross: 0,
    net: 0,
    currency: "USD",
    location: "Karakoy",
    usage: "Portfolio",
    risks: [],
    missingFields: [],
    nextActions: ["Add to portfolio"],
    paymentStatus: "Paid",
    followUpDate: "This week",
    confidence: "High",
    sourceChannel: "Manual note",
    sourceSnippet: "Portfolio shoot complete. Select final edits and update public profile.",
    notes: "Select final edits and update public profile."
  }
];

export const initialPeople: Person[] = [
  {
    id: "dilek",
    name: "Dilek",
    role: "Booker",
    company: "Istanbul",
    category: "Agents",
    lastInteraction: "Yesterday",
    openLoops: "2 open loops",
    moneyConnected: "$1,260 expected",
    status: "Usage missing",
    notes: "Main contact for Beymen booking.",
    suggestedMessage:
      "Hey Dilek, can you please send usage, call time and payment terms for Beymen when available?"
  },
  {
    id: "selin",
    name: "Selin",
    role: "Agent",
    company: "Turkey",
    category: "Agents",
    lastInteraction: "Today",
    openLoops: "Waiting confirmation",
    moneyConnected: "$650 pending",
    status: "Waiting",
    notes: "Creator deal approval is still pending.",
    suggestedMessage: "Can you confirm the approval timing and posting date for the creator deal?"
  },
  {
    id: "istanbul-studio",
    name: "Istanbul Studio",
    role: "Client",
    company: "Shooting Istanbul",
    category: "Clients",
    lastInteraction: "24 days ago",
    openLoops: "Fee reminder",
    moneyConnected: "$840 overdue",
    status: "Overdue",
    notes: "Fee reminder needed.",
    suggestedMessage: "Following up on the open $840 fee for Shooting Istanbul. Can you confirm timing?"
  },
  {
    id: "zara-production",
    name: "Zara Production",
    role: "Client",
    company: "Zara",
    category: "Clients",
    lastInteraction: "Today",
    openLoops: "Location TBC",
    moneyConnected: "Rate TBC",
    status: "Option",
    notes: "Casting tomorrow at 11:30. Location still missing.",
    suggestedMessage: "Can you confirm tomorrow's casting location and final call time?"
  },
  {
    id: "mavi-team",
    name: "Mavi Team",
    role: "Brand",
    company: "Mavi",
    category: "Brands",
    lastInteraction: "Yesterday",
    openLoops: "Call sheet received",
    moneyConnected: "$590 expected",
    status: "Confirmed",
    notes: "Campaign confirmed for Friday.",
    suggestedMessage: "Thanks, call sheet received. I will be there Friday at 08:00."
  },
  {
    id: "polina",
    name: "Polina",
    role: "Collaborator",
    company: "Portfolio",
    category: "Collaborators",
    lastInteraction: "This week",
    openLoops: "Portfolio update",
    moneyConnected: "No invoice",
    status: "Done",
    notes: "Test shoot final selection pending.",
    suggestedMessage: "Can you send the final selects so I can update my portfolio?"
  }
];

export const initialMoneyRecords: MoneyRecord[] = [
  {
    id: "shooting-istanbul-overdue",
    label: "Shooting Istanbul",
    amount: 840,
    status: "Overdue",
    detail: "Fee 24 days overdue"
  },
  {
    id: "fitting-deposit-pending",
    label: "Fitting deposit",
    amount: 420,
    status: "Pending",
    detail: "Awaiting confirmation"
  },
  {
    id: "creator-due",
    label: "Creator Brand Deal",
    amount: 650,
    status: "Upcoming",
    detail: "Due in 7 days"
  },
  {
    id: "beymen-expected",
    label: "Beymen",
    amount: 1260,
    status: "Expected",
    detail: "Jul 3-5 booking"
  }
];

export const initialFollowUps: FollowUp[] = [
  {
    id: "ask-beymen-usage",
    label: "Ask usage for Beymen",
    target: "Dilek",
    due: "Tomorrow",
    status: "Open"
  },
  {
    id: "confirm-zara-time",
    label: "Confirm call time for Zara",
    target: "Zara Production",
    due: "Today",
    status: "Open"
  },
  {
    id: "shooting-istanbul-fee",
    label: "Ask fee timing for Shooting Istanbul",
    target: "Istanbul Studio",
    due: "Today",
    status: "Open"
  },
  {
    id: "mavi-link",
    label: "Send portfolio link to Mavi",
    target: "Mavi Team",
    due: "This week",
    status: "Open"
  }
];

export const initialPortfolioItems: PortfolioItem[] = [
  {
    id: "beymen-portfolio",
    title: "Beymen",
    client: "Beymen",
    type: "Fashion booking",
    selected: true,
    date: "2026"
  },
  {
    id: "mavi-portfolio",
    title: "Mavi",
    client: "Mavi",
    type: "Campaign",
    selected: true,
    date: "2026"
  },
  {
    id: "zara-portfolio",
    title: "Zara Ecom",
    client: "Zara",
    type: "E-commerce",
    selected: true,
    date: "2026"
  },
  {
    id: "shooting-istanbul-portfolio",
    title: "Shooting Istanbul",
    client: "Istanbul Studio",
    type: "E-commerce shoot",
    selected: false,
    date: "2026"
  }
];

export const agencyAssignments: AgencyAssignment[] = [
  {
    id: "agency-zara",
    title: "Zara casting",
    meta: "Assigned to 4 models",
    action: "See confirmations",
    people: [
      { name: "Valeriy", status: "Seen", lastUpdate: "12 min ago" },
      { name: "Mina", status: "Confirmed", lastUpdate: "20 min ago" },
      { name: "Emir", status: "Sent", lastUpdate: "31 min ago" },
      { name: "Lara", status: "Waiting", lastUpdate: "1 hr ago" }
    ]
  },
  {
    id: "agency-beymen",
    title: "Beymen booking",
    meta: "Assigned to 2 models",
    action: "Send notification",
    people: [
      { name: "Valeriy", status: "Confirmed", lastUpdate: "Today" },
      { name: "Ece", status: "Seen", lastUpdate: "Today" }
    ]
  },
  {
    id: "agency-mavi",
    title: "Mavi campaign",
    meta: "Confirmed with 1 model",
    action: "Set status",
    people: [{ name: "Valeriy", status: "Confirmed", lastUpdate: "Yesterday" }]
  },
  {
    id: "agency-creator",
    title: "Creator shoot",
    meta: "Waiting for approval",
    action: "Add work item",
    people: [
      { name: "Nehir", status: "Waiting", lastUpdate: "2 hrs ago" },
      { name: "Can", status: "Sent", lastUpdate: "2 hrs ago" }
    ]
  }
];
