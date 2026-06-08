export const MOCK_POSTS = [
  {
    id: 1,
    author: "Sachin Kumar",
    avatar: "SK",
    authorHandle: "@sachin_kumar",
    content:
      "Road maintenance alert! Main Street will be under construction next week. Please plan your commute accordingly.",
    likes: 45,
    comments: 12,
    shares: 8,
    timestamp: "2 hours ago",
    communityId: 1,
    location: "Bangalore",
    type: "announcement",
  },
  {
    id: 2,
    author: "Emma Davis",
    avatar: "ED",
    authorHandle: "@emma_dev",
    content:
      "Local farmer's market happening this Saturday! Fresh vegetables and homemade goods. Meet at Central Park.",
    likes: 128,
    comments: 23,
    shares: 18,
    timestamp: "4 hours ago",
    communityId: 2,
    location: "Bangalore",
    type: "event",
  },
  {
    id: 3,
    author: "James Wilson",
    avatar: "JW",
    authorHandle: "@james_w",
    content:
      "Looking for volunteers for the community cleanup drive next Sunday. Let's make our neighborhood cleaner!",
    likes: 89,
    comments: 15,
    shares: 5,
    timestamp: "6 hours ago",
    communityId: 1,
    location: "Bangalore",
    type: "text",
  },
  {
    id: 4,
    author: "Lisa Chen",
    avatar: "LC",
    authorHandle: "@lisa_chen",
    content:
      "New coffee shop opening downtown! They're hiring part-time staff. Great opportunity for students.",
    likes: 156,
    comments: 41,
    shares: 12,
    timestamp: "8 hours ago",
    communityId: 3,
    location: "Bangalore",
    type: "text",
  },
  {
    id: 5,
    author: "Michael Brown",
    avatar: "MB",
    authorHandle: "@m_brown",
    content:
      "Safety reminder: Keep your front doors locked. There have been some burglaries in the area. Report any suspicious activity!",
    likes: 412,
    comments: 67,
    shares: 89,
    timestamp: "10 hours ago",
    communityId: 4,
    location: "Bangalore",
    type: "announcement",
  },
];

export const MOCK_COMMUNITIES = [
  {
    id: 1,
    name: "Indiranagar Neighborhood",
    location: "Bangalore",
    members: 1243,
    description:
      "Local community for Indiranagar residents. Share updates, events, and neighborhood news.",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop",
    category: "Neighborhood",
    isJoined: true,
  },
  {
    id: 2,
    name: "Whitefield Community",
    location: "Bangalore",
    members: 892,
    description:
      "Connect with residents of Whitefield. Local events, recommendations, and community initiatives.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
    category: "Neighborhood",
    isJoined: false,
  },
  {
    id: 3,
    name: "Koramangala Local Business",
    location: "Bangalore",
    members: 2103,
    description:
      "Small business owners and entrepreneurs in Koramangala. Share tips, collaborate, and grow together.",
    image:
      "https://images.unsplash.com/photo-1677442d019cecf8ec0c303a463c1c4eb3e61889?w=400&h=300&fit=crop",
    category: "Local Business",
    isJoined: false,
  },
  {
    id: 4,
    name: "Bangalore Safety Watch",
    location: "Bangalore",
    members: 567,
    description:
      "Community safety alerts, incident reports, and neighborhood watch coordination.",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop",
    category: "Safety",
    isJoined: false,
  },
  {
    id: 5,
    name: "Bangalore Events & Meetups",
    location: "Bangalore",
    members: 734,
    description:
      "Discover and organize local events, meetups, and community gatherings.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
    category: "Events",
    isJoined: false,
  },
  {
    id: 6,
    name: "Bangalore Culture & Heritage",
    location: "Bangalore",
    members: 456,
    description:
      "Preserve and celebrate local culture, traditions, and heritage of Bangalore.",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop",
    category: "Culture",
    isJoined: false,
  },
  {
    id: 7,
    name: "Local Coffee & Code",
    location: "Bangalore",
    members: 445,
    description:
      "Connect with developers in your area. Coffee, code, and community.",
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=300&fit=crop",
    category: "Social",
    isJoined: true,
  },
];

export const MOCK_EVENTS = [
  {
    id: 1,
    title: "Community Cleanup Drive",
    description:
      "Join us in cleaning up our neighborhood! Supplies will be provided.",
    location: "Central Park, Bangalore",
    startDate: "2026-05-05T08:00:00Z",
    endDate: "2026-05-05T12:00:00Z",
    organizer: "James Wilson",
    attendees: 45,
    communityId: 1,
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
    category: "Community",
    maxAttendees: 100,
  },
  {
    id: 2,
    title: "Farmer's Market",
    description:
      "Fresh produce and homemade goods from local farmers.",
    location: "Central Square, Bangalore",
    startDate: "2026-05-03T08:00:00Z",
    endDate: "2026-05-03T14:00:00Z",
    organizer: "Emma Davis",
    attendees: 200,
    communityId: 2,
    image:
      "https://images.unsplash.com/photo-1488459716781-6818e6ff9b5b?w=400&h=300&fit=crop",
    category: "Market",
    maxAttendees: 0,
  },
  {
    id: 3,
    title: "Tech Meetup - Web Development",
    description:
      "Learn about latest trends in web development and network with other developers.",
    location: "TechHub, Bangalore",
    startDate: "2026-05-08T18:00:00Z",
    endDate: "2026-05-08T20:00:00Z",
    organizer: "Sachin Kumar",
    attendees: 67,
    communityId: 3,
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop",
    category: "Workshop",
    maxAttendees: 50,
  },
];