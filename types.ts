

export type PlayerTrait = 'Clutch' | 'Injury Prone' | 'Team Captain' | 'Workhorse';

export interface PlayerStats {
  gamesPlayed: number;
  passYds: number;
  passTDs: number;
  rushYds: number;
  rushTDs: number;
  recYds: number;
  recTDs: number;
  tackles: number;
  sacks: number;
  ints: number;
}

export interface PlayerGoal {
    description: string;
    stat: keyof Omit<PlayerStats, 'gamesPlayed'>;
    target: number;
    reward: {
        attribute: keyof Player['attributes'];
        points: number;
    };
    isCompleted: boolean;
}

export interface Player {
  id: string;
  globalPlayerId?: string;
  name: string;
  position: Position;
  year: 'FR' | 'SO' | 'JR' | 'SR';
  highSchoolClass?: WVClass;
  district?: WVDistrict;
  starRating?: number;
  hometownPride?: number;
  arcadeAttributes?: {
    Speed: number;
    Strength: number;
    Skill: number;
    Stamina: number;
  };
  simAttributes?: {
    Acceleration: number;
    Elusiveness: number;
    ThrowPower: number;
    DeepAccuracy: number;
    PressCoverage: number;
    BlockShedding: number;
    InjuryResistance: number;
  };
  collegeInterestList?: CollegeInterest[];
  attributes: {
    OVR: number;
    Speed: number;
    Strength: number;
    Stamina: number;
    Tackle: number;
    Catch: number;
    Pass: number;
    Block: number;
    Consistency: number;
    Potential: number;
  };
  seasonStats: PlayerStats;
  jvSeasonStats: PlayerStats; // New field for JV stats
  careerStats: PlayerStats;
  isInjured: number; // Games remaining on injury
  morale: number; // 0-100
  currentStamina: number; // 0-100
  traits: PlayerTrait[];
  gpa: number;
  isSuspended: number; // Games remaining on suspension
  stringer: number; // 1 for starter, 2 for backup, etc.
  jvStringer?: number;
  rosterStatus: 'VARSITY' | 'JV'; // New field for JV system
  isVarsityBackup?: boolean;
  // MyCareer specific fields
  isPlayerCharacter?: boolean;
  xp?: number;
  xpToNextLevel?: number;
  skillPoints?: number;
  archetype?: string;
  coachRelationship?: number; // 0-100
  collegeOffers?: any[]; // Simplified for now
  isOnProbation?: boolean;
  disciplinarySuspension?: number; // Games remaining
  goals?: PlayerGoal[];
  // College Career fields
  collegeSeasonStats: PlayerStats;
  collegeCareerStats: PlayerStats;
  jerseyNumber?: string;
  height?: string;
  weight?: number;
  highlightViews?: number;
  followers?: number;
}

export type Position = 'QB' | 'RB' | 'WR' | 'TE' | 'OL' | 'DL' | 'LB' | 'DB' | 'K/P';

export interface Recruit extends Omit<Player, 'year' | 'careerStats' | 'isInjured' | 'seasonStats' | 'jvSeasonStats' | 'morale' | 'currentStamina' | 'isSuspended' | 'stringer' | 'rosterStatus' | 'collegeSeasonStats' | 'collegeCareerStats'> {
  cost: number;
  starRating: number;
  blurb: string;
}

export type WVClass = 'A' | 'AA' | 'AAA' | 'AAAA';
export type WVDistrict = 'Eastern Panhandle' | 'Kanawha Valley' | 'Northern Panhandle' | 'Mon Valley' | 'Coalfields' | 'Mid-Ohio Valley' | 'Mountain State' | 'Potomac Highlands';
export interface Team {
  id: number;
  name: string;
  ovr: number;
  roster: Player[];
  record: { wins: number; losses: number; };
  confRecord: { wins: number; losses: number; };
  rivalId?: number;
  class: WVClass;
  district?: WVDistrict;
  prestige: number; // 0-100
  chemistry: number; // 0-100
  classTitleStreak?: number;
}

export interface Game {
  week: number;
  opponentId: number;
  isHome: boolean;
  level?: 'VARSITY' | 'JV'; // New field for JV system
  weather?: 'Sunny' | 'Rainy' | 'Snowy';
  isRivalryGame?: boolean;
  result?: {
    opponentId: number;
    myScore: number;
    opponentScore: number;
    summary: string;
    recap: string; // AI generated recap
    headline?: string;
    newspaperSummary?: string;
    playLog: string[];
    playerStats: {
      myTeam: Record<string, Partial<PlayerStats>>;
      opponentTeam: Record<string, Partial<PlayerStats>>;
    };
  };
  playoffRound?: 'Quarterfinals' | 'Semifinals' | 'Championship' | 'ToC Semifinal' | 'ToC Final';
}

export type OffensivePlaybook = 'Balanced' | 'Spread' | 'Pro-Style' | 'Run Heavy' | 'Air Raid';
export type DefensivePlaybook = '4-3 Defense' | '3-4 Defense' | 'Nickel' | 'Aggressive';

// Expanded OffensivePlay for more variety
export type OffensivePlay = 
  | 'Inside Run' 
  | 'Outside Run'
  | 'Power Run'
  | 'Draw Play'
  | 'Slant' 
  | 'Post' 
  | 'Screen Pass'
  | 'Play Action'
  | 'Hail Mary';

export type DefensivePlay = 'Man Coverage' | 'Zone Coverage' | 'Blitz' | 'Contain' | 'Prevent';


export type OffensiveFormation = 'Shotgun' | 'I-Form' | 'Singleback' | 'Pistol';
export type RunDirection = 'Inside Left' | 'Inside Right' | 'Outside Left' | 'Outside Right';
export type PassConcept = 'Four Verticals' | 'Shallow Cross' | 'Mesh' | 'Screen' | 'Play Action Deep';
export interface CustomOffensivePlay {
    id: string;
    name: string;
    type: 'Run' | 'Pass';
    formation: OffensiveFormation;
    // Run-specific
    direction?: RunDirection;
    // Pass-specific
    concept?: PassConcept;
    primaryReceiver?: 'WR1' | 'WR2' | 'TE';
}

export type DefensiveFormation = '4-3' | '3-4' | 'Nickel' | 'Dime';
export type CoverageScheme = 'Man-to-Man' | 'Cover 2 Zone' | 'Cover 3 Zone' | 'Cover 4 Zone';
export type BlitzPackage = 'None' | 'Linebacker' | 'Cornerback' | 'Safety';
export interface CustomDefensivePlay {
    id: string;
    name: string;
    formation: DefensiveFormation;
    coverage: CoverageScheme;
    blitz: BlitzPackage;
}

export interface CustomPlaybook {
    id: string;
    name: string;
    type: 'Offense' | 'Defense';
    plays: (CustomOffensivePlay | CustomDefensivePlay)[];
}


export interface GameStrategy {
    offense: string;
    defense: string;
}

export type PlayoffMatchup = {
  team1Id: number;
  team2Id: number;
  winnerId?: number;
  game?: Game;
};

export interface PlayoffBracket {
  quarterfinals: PlayoffMatchup[];
  semifinals: PlayoffMatchup[];
  final: PlayoffMatchup | null;
}

export interface SeasonAwards {
    mvp: Player | null;
    bestQB: Player | null;
    bestRB: Player | null;
    bestWR: Player | null;
    bestDefender: Player | null;
    bestOL: Player | null;
    bestKP: Player | null;
    coachOfTheYear: { name: string, teamName: string } | null;
}

export interface Sponsor {
    id: string;
    name: string;
    type: 'Local' | 'Regional' | 'National';
    payoutPerWin: number;
    signingBonus: number;
    duration: number; // in seasons
}

export interface InboxMessage {
    id:string;
    week: number;
    season: number;
    from: string;
    subject: string;
    body: string;
    read: boolean;
    type: 'GENERAL' | 'COACH_OFFER' | 'PLAYER_OFFER' | 'TRANSFER_REQUEST' | 'ACADEMIC_WARNING' | 'PROMOTION' | 'COMMITMENT' | 'RECRUITING_MILESTONE';
    offerDetails?: {
        fromTeamId: number;
        newTeamId: number;
        type: 'COACH_OFFER' | 'PLAYER_OFFER';
    };
}

export interface Staff {
    id: string;
    name: string;
    type: 'OC' | 'DC' | 'Trainer' | 'Doctor';
    rating: number; // 1-100
    salary: number;
    scheme?: OffensivePlaybook | DefensivePlaybook;
}

export interface Trophy {
    season: number;
    award: string; // e.g., "National Champions", "MVP Award"
    playerName?: string; // For player-specific awards
    playerId?: string;
}

export interface CollegeTrophy extends Trophy {
    category: 'Individual' | 'Team' | 'Seasonal' | 'Special' | 'Rivalry';
}

export interface ActiveGameState {
  quarter: number;
  time: number; // in seconds
  down: number;
  distance: number;
  yardLine: number; // 0-100, from player's perspective (0 is own goal line)
  possession: 'player' | 'opponent';
  playerScore: number;
  opponentScore: number;
  gameId: string; // To link to the scheduled game
  opponentId: number;
  playLog: string[];
  isGameOver: boolean;
  momentum: number; // -100 (opponent) to 100 (player)
  playerTeamStats: Record<string, Partial<PlayerStats>>;
  opponentTeamStats: Record<string, Partial<PlayerStats>>;
  playerTeamId: number;
}

export interface StatEvent {
    playerId: string;
    team: 'player' | 'opponent';
    stat: keyof Omit<PlayerStats, 'gamesPlayed'>;
    value: number;
}
export interface PlayOutcome {
    description: string;
    yards: number;
    isTurnover: boolean;
    isTouchdown: boolean;
    isFirstDown: boolean;
    statEvents: StatEvent[];
    newMomentum: number;
}

export interface CoachSkill {
    name: string;
    description: string;
    level: number;
    maxLevel: number;
    cost: number[]; // cost for each level
}

export type CoachSkillTree = Record<string, CoachSkill>;

export interface Coach {
  name: string;
  archetype: 'Motivator' | 'Strategist' | 'Recruiter';
  points: number;
  skillTree: CoachSkillTree;
  championships: number;
  totalWins: number;
  seasonsCoached: number;
}

export interface GodModeState {
    isEnabled: boolean;
    unlimitedFunds: boolean;
    maxFacilities: boolean;
    perfectAcademics: boolean;
    perfectMorale: boolean;
    maxCoaching: boolean;
    perfectRecruiting: boolean;
    forceWinGames: boolean;
    unlimitedStamina: boolean;
    infiniteSkillPoints: boolean;
    // New detailed controls
    canEditPlayers: boolean;
    canTransferAnytime: boolean; // MyCareer
    autoCrazyStats: boolean; // MyCareer
    autoStart: boolean; // MyCareer
    makeMyPlayer99: boolean; // MyCareer
    makeMyTeam99: boolean; // Dynasty
    // New Features
    noInjuries: boolean;
    revealAllRecruitRatings: boolean;
    editAllPlayers: boolean;
    maxPlayerDevelopment: boolean;
    ignoreEligibility: boolean;
    ovrTarget: number;
}

export interface HallOfFameInductee {
    type: 'Player' | 'Coach' | 'Team';
    yearInducted: number;
    details: PlayerHOFDetails | CoachHOFDetails | TeamHOFDetails;
}

export interface PlayerHOFDetails {
    playerId: string;
    name: string;
    position: Position;
    careerStats: PlayerStats;
}

export interface CoachHOFDetails {
    name: string;
    championships: number;
    totalWins: number;
}

export interface TeamHOFDetails {
    teamId: number;
    teamName: string;
    season: number;
    record: { wins: number; losses: number; };
    accolade: string; // e.g., "Undefeated Season"
}

export interface ScoutingReport {
    teamId: number;
    teamName: string;
    ovr: number;
    record: { wins: number; losses: number };
    bestPlayers: Player[];
    strategy: GameStrategy;
    tactic: {
        strength: string;
        weakness: string;
        suggestion: string;
    };
}

// FIX: Changed 'interface' to 'type' as an interface cannot be a union type.
export type TrainingFocus = 'Passing Offense' | 'Rushing Offense' | 'Pass Defense' | 'Rush Defense' | 'Special Teams' | 'Physical';

export interface NewsArticle {
    id: string;
    week: number;
    season: number;
    headline: string;
    body: string;
    type: 'GENERAL' | 'PLAYER_FOCUS' | 'TEAM_FOCUS'; // For notifications
    relatedId?: string | number; // Player ID or Team ID
}

export interface CollegeOffer {
    id: string;
    collegeName: string;
    tier: 'D1-FBS' | 'D1-FCS' | 'D2' | 'D3' | 'JUCO';
    prestige: number; // 1-100
}

export interface CollegeInterest {
  collegeName: string;
  interestLevel: number;
  motivation?: 'Close to Home' | 'Program Prestige' | 'Playing Time' | 'Family' | 'Academics';
}

export type RecruitingAction = 'Send_Text' | 'Contact_Family' | 'In_Home_Visit' | 'NIL_Promise';

export interface HighSchoolPlayer {
  id: string;
  name: string;
  position: Position;
  highSchoolName?: string;
  hype: number;
  legacy: string[];
  recruitmentTier: 'Tier 3' | 'Tier 2' | 'Tier 1';
  stats: PlayerStats;
  attributes: Player['attributes'];
  coachTrust: number;
  academicGpa: number;
}

export interface CollegePlayer {
  id: string;
  name: string;
  position: Position;
  collegeName: string;
  rosterDepth: number;
  coachTrust: number;
  transferPortalEligible: boolean;
  stats: PlayerStats;
  attributes: Player['attributes'];
  legacy: string[];
}

export interface ProPlayer {
  id: string;
  name: string;
  position: Position;
  franchise: string;
  salary: number;
  role: 'Practice Squad' | 'Backup' | 'Starter' | 'Star';
  stats: PlayerStats;
  attributes: Player['attributes'];
  legacy: string[];
}

export interface AchievementTrack {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
}

export interface ArchivedCareerRecord {
  globalPlayerId: string;
  playerName: string;
  highSchoolStats: PlayerStats;
  collegeStats?: PlayerStats;
  awards: string[];
  finalStarRating: number;
}

export interface AlumniRecord {
  globalPlayerId: string;
  playerName: string;
  position: Position;
  highSchoolTeam: string;
  graduationSeason: number;
  destination: string;
  status: 'College' | 'Working' | 'NFL' | 'Retired';
  collegeStats?: PlayerStats;
  awards: string[];
}

export interface CareerSummary {
    isPlayer: boolean;
    name: string;
    finalTeamName: string;
    seasons: number;
    wins?: number;
    championships?: number;
    careerStats?: PlayerStats;
    position?: Position;
    attributes?: Player['attributes'];
    globalPlayerId?: string;
    collegeCommitted?: string;
    trophies: Trophy[];
}

export interface CollegeTeam {
  id: string;
  name: string;
  ovr: number;
  roster: Player[]; // Will only contain key players for simulation purposes, not full rosters
  prestige: number;
  conference: string;
  record: { wins: number; losses: number; };
  confRecord: { wins: number; losses: number; };
}

export interface Conference {
    name: string;
    teams: string[]; // array of team IDs
}

export interface CollegeGameState {
    season: 'FR' | 'SO' | 'JR' | 'SR'; // Player's year
    week: number;
    teams: CollegeTeam[];
    conferences: Conference[];
    schedule: Record<string, Game[]>; // teamId -> schedule
    nationalRankings: { teamId: string; rank: number }[];
    playoffTeams: string[]; // 4 team IDs
    nationalChampion: string | null;
    trophyCase: CollegeTrophy[];
    sponsors: any[]; // Simplified
    news: NewsArticle[];
    awards: CollegeTrophy[];
    depthChart: string[];
    academicGpa?: number;
    interviewScore?: number;
    interviewCompleted?: boolean;
    draftStock?: number;
}

  export interface ProCareerState {
    playerName: string;
    position: Position;
    teamName: string;
    teamAbbreviation: string;
    draftRound: number;
    draftPick: number;
    overallPick: number;
    salary: number;
    contractYears: number;
    season: number;
    week: number;
    record: { wins: number; losses: number };
    role: 'Practice Squad' | 'Backup' | 'Starter' | 'Star';
    goals: string[];
    seasonStats: PlayerStats;
    careerStats: PlayerStats;
    awards: string[];
    isRetired: boolean;
  }

  export interface LegacyFeature {
    id: string;
    name: string;
    category: string;
    description: string;
  }

  export interface LegacyState {
    features: LegacyFeature[];
    activated: string[];
    weekEvent: string;
    weather: 'Sunny' | 'Rain' | 'Fog' | 'Sleet' | 'Mud';
    travelFatigue: number;
    grit: number;
    crowdNoise: number;
    academicStanding: number;
    mediaHype: number;
    burnout: number;
    legacyScore: number;
    stateRank: number;
    recordBreakers: string[];
    schoolHistory: { titles: number; allTimeWins: number; retiredNumbers: string[] };
    recruitingBoard: { school: string; interest: number; pipeline: boolean }[];
    headlines: string[];
  }


export interface GameState {
  gameMode: 'DYNASTY' | 'MY_CAREER' | 'COLLEGE_CAREER' | 'PRO_CAREER' | 'DYNASTY_OVER' | 'CAREER_OVER' | null;
  myTeamId: number | null;
  myPlayerId: string | null;
  teams: Team[];
  season: number;
  week: number; // 1-10 reg, 11-13 playoffs, 14-15 ToC, 16 Awards, 17 Training, 18 Recruiting/Transfer
  schedule: Record<number, Game[]>; // teamId -> schedule
  jvSchedule: Record<number, Game[]>; // teamId -> JV schedule
  funds: number;
  facilities: {
    coaching: { level: number; cost: number };
    training: { level: number; cost: number };
    rehab: { level: number; cost: number };
    tutoring: { level: number; cost: number };
    stadium: { level: number; cost: number };
  };
  nationalRankings: { teamId: number; rank: number }[];
  playoffBracket: Record<WVClass, PlayoffBracket> | null;
  tocBracket: PlayoffMatchup[] | null;
  classChampions: Record<WVClass, number | null>;
  tocChampion: number | null;
  lastGameResult: Game['result'] | null;
  gameLog: string[];
  recruits: Recruit[];
  signedRecruits: Recruit[];
  isOffseason: boolean;
  seasonAwards: SeasonAwards;
  jvSeasonAwards: SeasonAwards;
  customPlaybooks: CustomPlaybook[];
  // New detailed features
  fanHappiness: number; // 0-100
  activeSponsor: Sponsor | null;
  availableSponsors: Sponsor[];
  inbox: InboxMessage[];
  staff: Staff[];
  staffMarket: Staff[];
  myStrategy: GameStrategy;
  trophyCase: Trophy[];
  recruitingPoints: number;
  recruitingHours: number;
  weeklyRecruitingHours: number;
  complianceInvestigations: number;
  careerArchive: ArchivedCareerRecord[];
  alumni: AlumniRecord[];
  coach: Coach;
  schoolPrestige: number; // 0-100
  hallOfFame: HallOfFameInductee[];
  practiceSessions: number; // MyCareer weekly practice limit
  news: NewsArticle[];
  collegeOffers: CollegeOffer[];
  committedCollege: CollegeOffer | null;
  // God Mode flag
  godMode: GodModeState | null;
  activeGame: ActiveGameState | null;
  // New Features
  transferPortal: Player[];
  careerSummary: CareerSummary | null;
  isEliminated: boolean; // Flag for missing playoffs
  transferOffers: { teamId: number, teamName: string, prestige: number }[]; // For MyCareer end of season
  // Commitment Process
  top5Colleges: CollegeOffer[] | null;
  commitmentPhase: 'NONE' | 'TOP_5_PENDING' | 'COMMITTED';
  lastReadNewsCount: number;
  // Lifecycle continuity state
  legacyHallOfFame?: string[];
  highSchoolCareer?: HighSchoolPlayer | null;
  collegeCareer?: CollegePlayer | null;
  proCareerPlayer?: ProPlayer | null;
  // College Career State
  collegeGameState: CollegeGameState | null;
  proCareer: ProCareerState | null;
  legacy: LegacyState;
}

export type TrainingProgram = 'NONE' | 'CONDITIONING' | 'STRENGTH' | 'AGILITY' | 'PASSING' | 'RECEIVING' | 'TACKLING';

export type Screen = 
  | 'TEAM_SELECTION'
  | 'MAIN_MENU'
  | 'ROSTER'
  | 'SCHEDULE'
  | 'STANDINGS'
  | 'FACILITIES'
  | 'AWARDS'
  | 'GOD_MODE'
  | 'RECRUITMENT'
  | 'GAME_MODAL'
  | 'OFFSEASON_MODAL'
  | 'GAME_OVER'
  | 'NATIONAL_STATS'
  | 'COACHES'
  | 'SPONSORS'
  | 'INBOX'
  | 'TACTICS'
  | 'TROPHY_CASE'
  | 'TRAINING_CAMP'
  | 'AWARD_RACES'
  | 'STAFF'
  | 'HALL_OF_FAME'
  | 'NEWS'
  | 'PLAYOFFS_HUB'
  | 'CAREER_OVER'
  // New Screens
  | 'MODE_SELECTION'
  | 'MY_CAREER_CREATION'
  | 'MY_CAREER_PLAYER_CHOICE'
  | 'MY_CAREER_EXISTING_PLAYER_SELECTION'
  | 'MY_CAREER_HUB'
  | 'PRACTICE'
  | 'DEPTH_CHART'
  | 'TEAM_PROFILE_HUB'
  | 'COACH_HUB'
  | 'GOD_MODE_SETTINGS'
  | 'TRANSFER_SELECTION'
  | 'TEAM_STATS'
  | 'DYNASTY_OVER'
  | 'COMMITMENT_HUB'
  // JV Screens
  | 'JV_HUB'
  | 'JV_ROSTER'
  | 'JV_SCHEDULE'
  | 'JV_STATS'
  | 'JV_AWARDS'
  // New
  | 'PLAYBOOK_EDITOR'
  | 'TRANSFER_PORTAL'
  | 'CAREER_SUMMARY'
  | 'MY_CAREER_TRANSFER_CHOICE'
  | 'PLAY_GAME'
  // College Screens
  | 'COLLEGE_CAREER_HUB'
  | 'COLLEGE_SCHEDULE'
  | 'COLLEGE_STATS'
  | 'COLLEGE_AWARDS'
  | 'COLLEGE_INTERVIEW'
  | 'ALUMNI'
  | 'DORM_ROOM' // Player's personal trophy display
  | 'COLLEGE_HALL_OF_CHAMPIONS'
  | 'PRO_CAREER_HUB'
  | 'WV_LEGACY'; // Team trophy display
  
