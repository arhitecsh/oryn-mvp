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
  id: "demo-creative",
  name: "Demo Creative",
  role: "Model / Creative",
  location: "Istanbul / Remote",
  monthlyTarget: 5000
};

export const modeOptions: ModeOption[] = [
  {
    id: "general",
    title: "Creative work",
    labels: ["Opportunities", "People", "Money", "Deadlines"],
    sampleLine: "Start neutral. telltrack learns from the work you capture."
  },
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
    id: "agent",
    title: "Agent / Manager",
    labels: ["Talent", "Options", "Negotiations", "Collections"],
    sampleLine: "Track talent requests, negotiations, logistics and collections."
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

const now = new Date();
const recentIso = new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString();
const dueInDays = (days: number) => new Date(now.getTime() + days * 24 * 60 * 60 * 1000).toISOString();

export const initialWorkItems: WorkItem[] = [
  {
    id: "opal-ecom",
    title: "Opal Ecom",
    type: "Casting",
    segment: "Model / E-commerce",
    client: "Opal Production",
    personId: "opal-production",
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
    sourceSnippet: "Casting tomorrow 11:30 for Opal ecom. Location and rate to follow.",
    notes: "Bring updated digitals and simple black look.",
    outcome: "Confirm the casting details before committing tomorrow morning.",
    assertions: [
      {
        id: "opal-call-time",
        label: "Call time moved to 11:30",
        kind: "observed",
        source: "Casting tomorrow 11:30 for Opal ecom.",
        confidence: "High",
        confirmed: true,
        confirmedAt: recentIso
      },
      {
        id: "opal-location-guess",
        label: "Likely at the Opal studio (unconfirmed)",
        kind: "inference",
        source: "Location and rate to follow.",
        confidence: "Low"
      }
    ],
    todayStatus: "needs_decision"
  },
  {
    id: "northline-booking",
    title: "Northline Booking",
    type: "Confirmed booking",
    segment: "Model / Fashion",
    client: "Northline Studio",
    personId: "sample-booker",
    status: "Confirmed",
    date: "Jul 3-5",
    time: "Call time missing",
    rate: "$420/day",
    gross: 1260,
    net: 1008,
    currency: "USD",
    location: "Studio address shared",
    usage: "Unknown",
    risks: ["Usage not confirmed", "Call time missing", "Blocks three days", "Payment terms unclear"],
    missingFields: ["Usage", "Call time", "Payment terms"],
    nextActions: ["Ask usage", "Ask call time", "Confirm payment terms"],
    paymentStatus: "Expected",
    followUpDate: "Tomorrow",
    confidence: "High",
    sourceChannel: "WhatsApp screenshot",
    sourceSnippet:
      "Northline confirmed 3 days, 420/day. Usage and final call time still missing.",
    notes: "Booker: Sample Booker. Three day booking. Commission estimate is 20%.",
    outcome: "Lock usage and call time so the three-day hold is safe to keep.",
    assertions: [
      {
        id: "northline-rate",
        label: "Rate agreed at $420/day for 3 days",
        kind: "observed",
        source: "Northline confirmed 3 days, 420/day.",
        confidence: "High"
      },
      {
        id: "northline-usage",
        label: "Usage still unconfirmed",
        kind: "hypothesis",
        source: "Usage and final call time still missing.",
        confidence: "Low"
      }
    ],
    proposedAction: {
      id: "northline-call-sheet-reply",
      label: "Send reply: 'Ok, waiting for call sheet'",
      message: "Sample Booker"
    }
  },
  {
    id: "blue-hour-campaign",
    title: "Blue Hour Campaign",
    type: "Campaign",
    segment: "Model / Fashion",
    client: "Blue Hour Team",
    personId: "blue-hour-team",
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
    notes: "Call sheet received.",
    outcome: "Everything confirmed — just review the call sheet before Friday.",
    assertions: [
      {
        id: "blue-hour-call-sheet",
        label: "Call sheet received for Friday 08:00",
        kind: "observed",
        source: "Call sheet attached. Friday 08:00, Studio 42.",
        confidence: "High",
        confirmed: true,
        confirmedAt: recentIso
      }
    ]
  },
  {
    id: "sample-booking-fee-card",
    title: "Sample Booking Fee",
    type: "Completed shoot",
    segment: "Model / E-commerce",
    client: "Studio Loop",
    personId: "studio-loop",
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
    sourceSnippet: "Sample booking is complete. Fee is still unpaid after 24 days.",
    notes: "Fee is 24 days overdue."
  },
  {
    id: "glow-lab-content",
    title: "Glow Lab Content",
    type: "Brand deal",
    segment: "Creator / Social",
    client: "Glow Lab",
    personId: "glow-lab-contact",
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
    sourceSnippet:
      "Glow Lab wants one Reel and stories next week. Approval timing not confirmed.",
    notes: "Waiting for approval on content concept.",
    watches: [
      {
        id: "glow-lab-approval",
        label: "Waiting for approval window",
        condition: "Approval timing must arrive before the post date is confirmed",
        dueAt: dueInDays(3),
        active: true,
        status: "active"
      }
    ]
  },
  {
    id: "creative-collab-test",
    title: "Creative Collab Test",
    type: "Test shoot",
    segment: "Portfolio",
    client: "Creative Collab",
    personId: "creative-collab",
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
    sourceSnippet: "Portfolio test complete. Select final edits and update public profile.",
    notes: "Select final edits and update public profile."
  }
];

export const initialPeople: Person[] = [
  {
    id: "sample-booker",
    name: "Sample Booker",
    role: "Booker",
    company: "Northline Studio",
    category: "Agents",
    lastInteraction: "Yesterday",
    openLoops: "2 open loops",
    moneyConnected: "$1,260 expected",
    status: "Usage missing",
    notes: "Main contact for the Northline booking.",
    suggestedMessage:
      "Can you please send usage, call time and payment terms for Northline when available?"
  },
  {
    id: "glow-lab-contact",
    name: "Glow Lab Contact",
    role: "Brand contact",
    company: "Glow Lab",
    category: "Brands",
    lastInteraction: "Today",
    openLoops: "Waiting confirmation",
    moneyConnected: "$650 pending",
    status: "Waiting",
    notes: "Creator deal approval is still pending.",
    suggestedMessage: "Can you confirm the approval timing and posting date for the creator deal?"
  },
  {
    id: "studio-loop",
    name: "Studio Loop",
    role: "Client",
    company: "Studio Loop",
    category: "Clients",
    lastInteraction: "24 days ago",
    openLoops: "Fee reminder",
    moneyConnected: "$840 overdue",
    status: "Overdue",
    notes: "Fee reminder needed.",
    suggestedMessage: "Following up on the open $840 fee. Can you confirm payment timing?"
  },
  {
    id: "opal-production",
    name: "Opal Production",
    role: "Client",
    company: "Opal Production",
    category: "Clients",
    lastInteraction: "Today",
    openLoops: "Location TBC",
    moneyConnected: "Rate TBC",
    status: "Option",
    notes: "Casting tomorrow at 11:30. Location still missing.",
    suggestedMessage: "Can you confirm tomorrow's casting location and final call time?"
  },
  {
    id: "blue-hour-team",
    name: "Blue Hour Team",
    role: "Brand",
    company: "Blue Hour Team",
    category: "Brands",
    lastInteraction: "Yesterday",
    openLoops: "Call sheet received",
    moneyConnected: "$590 expected",
    status: "Confirmed",
    notes: "Campaign confirmed for Friday.",
    suggestedMessage: "Thanks, call sheet received. I will be there Friday at 08:00."
  },
  {
    id: "creative-collab",
    name: "Creative Collab",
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
    id: "sample-booking-fee",
    label: "Sample booking fee",
    amount: 840,
    status: "Overdue",
    detail: "Fee 24 days overdue",
    situationId: "sample-booking-fee-card",
    kind: "overdue"
  },
  {
    id: "pending-test-payment",
    label: "Pending test payment",
    amount: 420,
    status: "Pending",
    detail: "Awaiting confirmation",
    situationId: "creative-collab-test",
    kind: "invoiced"
  },
  {
    id: "example-payout",
    label: "Example payout",
    amount: 650,
    status: "Upcoming",
    detail: "Due in 7 days",
    kind: "expected"
  },
  {
    id: "confirmed-sample-booking",
    label: "Confirmed sample booking",
    amount: 1260,
    status: "Expected",
    detail: "Jul 3-5 booking",
    situationId: "northline-booking",
    kind: "expected"
  }
];

export const initialFollowUps: FollowUp[] = [
  {
    id: "ask-northline-usage",
    label: "Ask usage for Northline",
    target: "Sample Booker",
    due: "Tomorrow",
    status: "Open"
  },
  {
    id: "confirm-opal-time",
    label: "Confirm call time for Opal",
    target: "Opal Production",
    due: "Today",
    status: "Open"
  },
  {
    id: "sample-booking-fee-followup",
    label: "Ask fee timing for sample booking",
    target: "Studio Loop",
    due: "Today",
    status: "Open"
  },
  {
    id: "blue-hour-link",
    label: "Send portfolio link to Blue Hour",
    target: "Blue Hour Team",
    due: "This week",
    status: "Open"
  }
];

export const initialPortfolioItems: PortfolioItem[] = [
  {
    id: "northline-portfolio",
    title: "Northline Booking",
    client: "Northline Studio",
    type: "Fashion booking",
    selected: true,
    date: "2026"
  },
  {
    id: "blue-hour-portfolio",
    title: "Blue Hour Campaign",
    client: "Blue Hour Team",
    type: "Campaign",
    selected: true,
    date: "2026"
  },
  {
    id: "opal-portfolio",
    title: "Opal Ecom",
    client: "Opal Production",
    type: "E-commerce",
    selected: true,
    date: "2026"
  },
  {
    id: "sample-booking-portfolio",
    title: "Sample Booking Fee",
    client: "Studio Loop",
    type: "E-commerce shoot",
    selected: false,
    date: "2026"
  }
];

export const agencyAssignments: AgencyAssignment[] = [
  {
    id: "agency-opal",
    title: "Opal casting",
    meta: "Assigned to 4 creatives",
    action: "See confirmations",
    people: [
      { name: "Demo Talent A", status: "Seen", lastUpdate: "12 min ago" },
      { name: "Demo Talent B", status: "Confirmed", lastUpdate: "20 min ago" },
      { name: "Demo Talent C", status: "Sent", lastUpdate: "31 min ago" },
      { name: "Demo Talent D", status: "Waiting", lastUpdate: "1 hr ago" }
    ]
  },
  {
    id: "agency-northline",
    title: "Northline booking",
    meta: "Assigned to 2 creatives",
    action: "Send notification",
    people: [
      { name: "Demo Talent A", status: "Confirmed", lastUpdate: "Today" },
      { name: "Demo Talent E", status: "Seen", lastUpdate: "Today" }
    ]
  },
  {
    id: "agency-blue-hour",
    title: "Blue Hour campaign",
    meta: "Confirmed with 1 creative",
    action: "Set status",
    people: [{ name: "Demo Talent A", status: "Confirmed", lastUpdate: "Yesterday" }]
  },
  {
    id: "agency-creator",
    title: "Creator sample shoot",
    meta: "Waiting for approval",
    action: "Add work item",
    people: [
      { name: "Demo Talent F", status: "Waiting", lastUpdate: "2 hrs ago" },
      { name: "Demo Talent G", status: "Sent", lastUpdate: "2 hrs ago" }
    ]
  }
];
