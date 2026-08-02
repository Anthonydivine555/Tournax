// Mock Data for Dream League Tournament Arena

export const currentUser = {
  id: 'usr_001',
  name: 'Alex "Striker" Johnson',
  username: 'alex_striker',
  email: 'alex@example.com',
  dreamLeagueId: 'DL-8847291',
  avatar: 'AJ',
  balance: 2450.00,
  stats: {
    totalWins: 47,
    totalLosses: 23,
    matchesPlayed: 70,
    winRate: 67.1,
    earnings: 12450.00,
    rank: 'Diamond',
    rankPoints: 2840
  }
};

export const users = [
  currentUser,
  {
    id: 'usr_002',
    name: 'Marcus "The Wall" Chen',
    username: 'marcus_wall',
    dreamLeagueId: 'DL-8847292',
    avatar: 'MC',
    stats: { totalWins: 52, totalLosses: 18, matchesPlayed: 70, winRate: 74.3, earnings: 15800.00, rank: 'Champion', rankPoints: 3100 }
  },
  {
    id: 'usr_003',
    name: 'Sarah "Speedster" Kim',
    username: 'sarah_speed',
    dreamLeagueId: 'DL-8847293',
    avatar: 'SK',
    stats: { totalWins: 38, totalLosses: 29, matchesPlayed: 67, winRate: 56.7, earnings: 8900.00, rank: 'Platinum', rankPoints: 2100 }
  },
  {
    id: 'usr_004',
    name: 'David "Dribble" Martinez',
    username: 'dave_dribble',
    dreamLeagueId: 'DL-8847294',
    avatar: 'DM',
    stats: { totalWins: 41, totalLosses: 25, matchesPlayed: 66, winRate: 62.1, earnings: 10200.00, rank: 'Diamond', rankPoints: 2450 }
  },
  {
    id: 'usr_005',
    name: 'Emma "Goalie" Wilson',
    username: 'emma_goalie',
    dreamLeagueId: 'DL-8847295',
    avatar: 'EW',
    stats: { totalWins: 35, totalLosses: 31, matchesPlayed: 66, winRate: 53.0, earnings: 7800.00, rank: 'Gold', rankPoints: 1800 }
  },
  {
    id: 'usr_006',
    name: 'James "Header" Brown',
    username: 'james_header',
    dreamLeagueId: 'DL-8847296',
    avatar: 'JB',
    stats: { totalWins: 44, totalLosses: 21, matchesPlayed: 65, winRate: 67.7, earnings: 11200.00, rank: 'Diamond', rankPoints: 2600 }
  },
  {
    id: 'usr_007',
    name: 'Lisa "Pass" Anderson',
    username: 'lisa_pass',
    dreamLeagueId: 'DL-8847297',
    avatar: 'LA',
    stats: { totalWins: 29, totalLosses: 36, matchesPlayed: 65, winRate: 44.6, earnings: 5400.00, rank: 'Silver', rankPoints: 1200 }
  },
  {
    id: 'usr_008',
    name: 'Tom "Tackle" Wright',
    username: 'tom_tackle',
    dreamLeagueId: 'DL-8847298',
    avatar: 'TW',
    stats: { totalWins: 48, totalLosses: 19, matchesPlayed: 67, winRate: 71.6, earnings: 13500.00, rank: 'Champion', rankPoints: 2950 }
  }
];

export const tournaments = [
  {
    id: 'tour_001',
    name: 'Weekend Championship',
    description: 'Compete in the ultimate weekend showdown. High stakes, high rewards!',
    entryFee: 50.00,
    prizePool: 2500.00,
    maxPlayers: 20,
    currentPlayers: 12,
    status: 'waiting',
    startDate: '2026-05-15T18:00:00Z',
    endDate: '2026-05-17T22:00:00Z',
    format: 'Single Elimination',
    gameMode: 'Classic',
    region: 'Global',
    skillLevel: 'All Ranks',
    organizer: 'Dream League Official',
    registeredPlayers: ['usr_001', 'usr_002', 'usr_003', 'usr_004', 'usr_005', 'usr_006', 'usr_007', 'usr_008', 'usr_009', 'usr_010', 'usr_011', 'usr_012'],
    image: 'championship'
  },
  {
    id: 'tour_002',
    name: 'Diamond League Cup',
    description: 'Exclusive tournament for Diamond rank and above players.',
    entryFee: 100.00,
    prizePool: 5000.00,
    maxPlayers: 16,
    currentPlayers: 16,
    status: 'full',
    startDate: '2026-05-10T20:00:00Z',
    endDate: '2026-05-12T23:00:00Z',
    format: 'Double Elimination',
    gameMode: 'Pro',
    region: 'Europe',
    skillLevel: 'Diamond+',
    organizer: 'Elite Gaming',
    registeredPlayers: ['usr_001', 'usr_002', 'usr_004', 'usr_006', 'usr_008', 'usr_013', 'usr_014', 'usr_015', 'usr_016', 'usr_017', 'usr_018', 'usr_019', 'usr_020', 'usr_021', 'usr_022', 'usr_023'],
    image: 'diamond'
  },
  {
    id: 'tour_003',
    name: 'Rookie Rush',
    description: 'Perfect for new players. Low entry fee, friendly competition.',
    entryFee: 10.00,
    prizePool: 500.00,
    maxPlayers: 32,
    currentPlayers: 8,
    status: 'waiting',
    startDate: '2026-05-20T16:00:00Z',
    endDate: '2026-05-22T20:00:00Z',
    format: 'Single Elimination',
    gameMode: 'Classic',
    region: 'Global',
    skillLevel: 'Bronze - Gold',
    organizer: 'Community',
    registeredPlayers: ['usr_024', 'usr_025', 'usr_026', 'usr_027', 'usr_028', 'usr_029', 'usr_030', 'usr_031'],
    image: 'rookie'
  },
  {
    id: 'tour_004',
    name: 'Midweek Masters',
    description: 'Quick tournament for busy players. Wednesday night action!',
    entryFee: 25.00,
    prizePool: 1200.00,
    maxPlayers: 12,
    currentPlayers: 5,
    status: 'waiting',
    startDate: '2026-05-07T19:00:00Z',
    endDate: '2026-05-07T23:00:00Z',
    format: 'Round Robin',
    gameMode: 'Classic',
    region: 'Americas',
    skillLevel: 'All Ranks',
    organizer: 'Dream League Official',
    registeredPlayers: ['usr_032', 'usr_033', 'usr_034', 'usr_035', 'usr_036'],
    image: 'midweek'
  },
  {
    id: 'tour_005',
    name: 'Champion Showdown',
    description: 'The ultimate test of skill. Champions only.',
    entryFee: 200.00,
    prizePool: 10000.00,
    maxPlayers: 8,
    currentPlayers: 8,
    status: 'ongoing',
    startDate: '2026-05-01T14:00:00Z',
    endDate: '2026-05-03T20:00:00Z',
    format: 'Single Elimination',
    gameMode: 'Pro',
    region: 'Global',
    skillLevel: 'Champion',
    organizer: 'Pro League',
    registeredPlayers: ['usr_002', 'usr_008', 'usr_037', 'usr_038', 'usr_039', 'usr_040', 'usr_041', 'usr_042'],
    image: 'champion'
  }
];

export const matches = [
  {
    id: 'match_001',
    tournamentId: 'tour_005',
    round: 'Quarter Final',
    playerA: { id: 'usr_002', name: 'Marcus "The Wall" Chen', score: 3 },
    playerB: { id: 'usr_008', name: 'Tom "Tackle" Wright', score: 2 },
    status: 'completed',
    winner: 'usr_002',
    deadline: '2026-05-01T18:00:00Z',
    submittedBy: 'usr_002',
    confirmedBy: 'usr_008'
  },
  {
    id: 'match_002',
    tournamentId: 'tour_005',
    round: 'Quarter Final',
    playerA: { id: 'usr_037', name: 'Ryan "Rocket" Lee', score: 1 },
    playerB: { id: 'usr_038', name: 'Chris "Cross" Taylor', score: 4 },
    status: 'completed',
    winner: 'usr_038',
    deadline: '2026-05-01T18:00:00Z',
    submittedBy: 'usr_038',
    confirmedBy: 'usr_037'
  },
  {
    id: 'match_003',
    tournamentId: 'tour_005',
    round: 'Quarter Final',
    playerA: { id: 'usr_039', name: 'Pat "Power" Green', score: null },
    playerB: { id: 'usr_040', name: 'Sam "Sprint" White', score: null },
    status: 'pending',
    winner: null,
    deadline: '2026-05-02T14:00:00Z',
    submittedBy: null,
    confirmedBy: null
  },
  {
    id: 'match_004',
    tournamentId: 'tour_005',
    round: 'Quarter Final',
    playerA: { id: 'usr_041', name: 'Jordan "Juke" Black', score: null },
    playerB: { id: 'usr_042', name: 'Casey "Chip" Gray', score: null },
    status: 'pending',
    winner: null,
    deadline: '2026-05-02T14:00:00Z',
    submittedBy: null,
    confirmedBy: null
  },
  {
    id: 'match_005',
    tournamentId: 'tour_005',
    round: 'Semi Final',
    playerA: { id: 'usr_002', name: 'Marcus "The Wall" Chen', score: null },
    playerB: { id: 'usr_038', name: 'Chris "Cross" Taylor', score: null },
    status: 'upcoming',
    winner: null,
    deadline: '2026-05-02T20:00:00Z',
    submittedBy: null,
    confirmedBy: null
  },
  {
    id: 'match_006',
    tournamentId: 'tour_001',
    round: 'Round of 16',
    playerA: { id: 'usr_001', name: 'Alex "Striker" Johnson', score: null },
    playerB: { id: 'usr_003', name: 'Sarah "Speedster" Kim', score: null },
    status: 'upcoming',
    winner: null,
    deadline: '2026-05-15T20:00:00Z',
    submittedBy: null,
    confirmedBy: null
  }
];

export const transactions = [
  { id: 'tx_001', type: 'deposit', amount: 500.00, status: 'completed', date: '2026-04-28T10:30:00Z', method: 'Credit Card', description: 'Account funding' },
  { id: 'tx_002', type: 'entry_fee', amount: -50.00, status: 'completed', date: '2026-04-29T14:15:00Z', method: 'Wallet', description: 'Weekend Championship entry' },
  { id: 'tx_003', type: 'prize', amount: 1200.00, status: 'completed', date: '2026-04-30T09:00:00Z', method: 'Wallet', description: 'Tournament winnings - Midweek Masters' },
  { id: 'tx_004', type: 'withdrawal', amount: -300.00, status: 'pending', date: '2026-05-01T11:20:00Z', method: 'Bank Transfer', description: 'Withdrawal to bank' },
  { id: 'tx_005', type: 'entry_fee', amount: -100.00, status: 'completed', date: '2026-05-01T08:45:00Z', method: 'Wallet', description: 'Diamond League Cup entry' },
  { id: 'tx_006', type: 'deposit', amount: 1000.00, status: 'completed', date: '2026-04-25T16:00:00Z', method: 'PayPal', description: 'Account funding' },
  { id: 'tx_007', type: 'prize', amount: 800.00, status: 'completed', date: '2026-04-27T12:30:00Z', method: 'Wallet', description: 'Tournament winnings - Rookie Rush' },
  { id: 'tx_008', type: 'entry_fee', amount: -25.00, status: 'completed', date: '2026-04-26T19:00:00Z', method: 'Wallet', description: 'Midweek Masters entry' }
];

export const matchHistory = [
  {
    id: 'hist_001',
    opponent: 'Marcus "The Wall" Chen',
    opponentId: 'usr_002',
    result: 'win',
    score: '3-1',
    tournament: 'Spring Classic',
    date: '2026-04-20T18:00:00Z',
    earnings: 450.00
  },
  {
    id: 'hist_002',
    opponent: 'Sarah "Speedster" Kim',
    opponentId: 'usr_003',
    result: 'loss',
    score: '2-4',
    tournament: 'Spring Classic',
    date: '2026-04-20T19:30:00Z',
    earnings: 0
  },
  {
    id: 'hist_003',
    opponent: 'David "Dribble" Martinez',
    opponentId: 'usr_004',
    result: 'win',
    score: '5-2',
    tournament: 'Midweek Masters',
    date: '2026-04-27T19:00:00Z',
    earnings: 800.00
  },
  {
    id: 'hist_004',
    opponent: 'Emma "Goalie" Wilson',
    opponentId: 'usr_005',
    result: 'win',
    score: '3-0',
    tournament: 'Midweek Masters',
    date: '2026-04-27T20:30:00Z',
    earnings: 400.00
  },
  {
    id: 'hist_005',
    opponent: 'James "Header" Brown',
    opponentId: 'usr_006',
    result: 'loss',
    score: '1-3',
    tournament: 'Diamond League Cup',
    date: '2026-04-29T20:00:00Z',
    earnings: 0
  },
  {
    id: 'hist_006',
    opponent: 'Lisa "Pass" Anderson',
    opponentId: 'usr_007',
    result: 'win',
    score: '4-2',
    tournament: 'Rookie Rush',
    date: '2026-04-24T16:00:00Z',
    earnings: 250.00
  },
  {
    id: 'hist_007',
    opponent: 'Tom "Tackle" Wright',
    opponentId: 'usr_008',
    result: 'win',
    score: '3-2',
    tournament: 'Champion Showdown Qualifier',
    date: '2026-04-28T21:00:00Z',
    earnings: 600.00
  }
];

export const disputes = [
  {
    id: 'disp_001',
    matchId: 'match_001',
    tournamentId: 'tour_005',
    reportedBy: 'usr_008',
    reportedAgainst: 'usr_002',
    reason: 'Opponent submitted incorrect score',
    status: 'open',
    date: '2026-05-01T15:30:00Z',
    evidence: 'Screenshot shows different score',
    resolution: null
  },
  {
    id: 'disp_002',
    matchId: 'match_002',
    tournamentId: 'tour_005',
    reportedBy: 'usr_037',
    reportedAgainst: 'usr_038',
    reason: 'Match was not played, opponent auto-submitted',
    status: 'under_review',
    date: '2026-05-01T16:00:00Z',
    evidence: 'No match found in game history',
    resolution: null
  },
  {
    id: 'disp_003',
    matchId: 'hist_003',
    tournamentId: 'tour_004',
    reportedBy: 'usr_004',
    reportedAgainst: 'usr_001',
    reason: 'Unfair gameplay - suspected cheating',
    status: 'resolved',
    date: '2026-04-28T10:00:00Z',
    evidence: 'Video recording of match',
    resolution: 'No violation found - match stands'
  }
];

export const adminUsers = [
  { id: 'usr_001', name: 'Alex Johnson', username: 'alex_striker', email: 'alex@example.com', dreamLeagueId: 'DL-8847291', status: 'active', role: 'player', joinDate: '2026-01-15T08:00:00Z', tournaments: 12, reports: 0 },
  { id: 'usr_002', name: 'Marcus Chen', username: 'marcus_wall', email: 'marcus@example.com', dreamLeagueId: 'DL-8847292', status: 'active', role: 'player', joinDate: '2026-01-20T09:00:00Z', tournaments: 15, reports: 1 },
  { id: 'usr_003', name: 'Sarah Kim', username: 'sarah_speed', email: 'sarah@example.com', dreamLeagueId: 'DL-8847293', status: 'active', role: 'player', joinDate: '2026-02-01T10:00:00Z', tournaments: 8, reports: 0 },
  { id: 'usr_004', name: 'David Martinez', username: 'dave_dribble', email: 'david@example.com', dreamLeagueId: 'DL-8847294', status: 'suspended', role: 'player', joinDate: '2026-02-10T11:00:00Z', tournaments: 10, reports: 2 },
  { id: 'usr_005', name: 'Emma Wilson', username: 'emma_goalie', email: 'emma@example.com', dreamLeagueId: 'DL-8847295', status: 'active', role: 'moderator', joinDate: '2026-01-10T07:00:00Z', tournaments: 20, reports: 0 },
  { id: 'usr_009', name: 'Admin User', username: 'admin', email: 'admin@dreamleague.com', dreamLeagueId: 'DL-0000001', status: 'active', role: 'admin', joinDate: '2025-12-01T00:00:00Z', tournaments: 0, reports: 0 }
];

export const notifications = [
  { id: 'notif_001', type: 'tournament', message: 'Weekend Championship starts in 2 hours!', time: '2 hours ago', read: false },
  { id: 'notif_002', type: 'match', message: 'Your match vs Sarah Kim is scheduled for tomorrow', time: '5 hours ago', read: false },
  { id: 'notif_003', type: 'prize', message: 'You won $800 in Midweek Masters!', time: '1 day ago', read: true },
  { id: 'notif_004', type: 'system', message: 'New fair play guidelines updated', time: '2 days ago', read: true },
  { id: 'notif_005', type: 'wallet', message: 'Deposit of $500 confirmed', time: '3 days ago', read: true }
];
