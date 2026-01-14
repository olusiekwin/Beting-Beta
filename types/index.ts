export interface User {
  id: string;
  email: string;
  name: string;
  balance: number;
  currency: string;
}

export interface Bet {
  id: string;
  gameId: string;
  gameName: string;
  betAmount: number;
  multiplier: number;
  payout: number;
  timestamp: Date;
  status: 'win' | 'loss';
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdraw';
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  timestamp: Date;
  method: string;
}

export interface LiveBet {
  id: string;
  username: string;
  betAmount: number;
  multiplier?: number;
  cashedOut: boolean;
}

export interface GameRound {
  id: string;
  multiplier: number;
  timestamp: Date;
}

export interface SportsMatch {
  id: string;
  sport: 'football' | 'basketball' | 'tennis' | 'baseball' | 'hockey';
  league: string;
  homeTeam: string;
  awayTeam: string;
  startTime: Date;
  status: 'upcoming' | 'live' | 'finished';
  homeOdds: number;
  drawOdds?: number;
  awayOdds: number;
  homeScore?: number;
  awayScore?: number;
  liveMinute?: string;
}

export interface SportsBet {
  id: string;
  matchId: string;
  betType: 'home' | 'draw' | 'away';
  odds: number;
  amount: number;
  potentialWin: number;
  status: 'pending' | 'won' | 'lost';
}
