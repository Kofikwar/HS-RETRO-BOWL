


import { WVClass, WVDistrict } from './types';

export const WV_DISTRICTS: WVDistrict[] = [
  'Eastern Panhandle',
  'Kanawha Valley',
  'Northern Panhandle',
  'Mon Valley',
  'Coalfields',
  'Mid-Ohio Valley',
  'Mountain State',
  'Potomac Highlands',
];

export const WV_TEAM_DISTRICTS: Record<number, WVDistrict> = {
  1: 'Eastern Panhandle', 2: 'Mountain State', 3: 'Mon Valley', 4: 'Kanawha Valley', 5: 'Kanawha Valley',
  6: 'Kanawha Valley', 7: 'Northern Panhandle', 8: 'Eastern Panhandle', 9: 'Mid-Ohio Valley', 10: 'Mid-Ohio Valley',
  11: 'Kanawha Valley', 12: 'Coalfields', 13: 'Eastern Panhandle', 14: 'Potomac Highlands', 15: 'Eastern Panhandle',
  16: 'Kanawha Valley', 17: 'Mountain State', 18: 'Mid-Ohio Valley', 19: 'Coalfields', 20: 'Mountain State',

  101: 'Northern Panhandle', 102: 'Mountain State', 103: 'Coalfields', 104: 'Kanawha Valley', 105: 'Northern Panhandle',
  106: 'Potomac Highlands', 107: 'Mountain State', 108: 'Coalfields', 109: 'Kanawha Valley', 110: 'Mountain State',
  111: 'Mountain State', 112: 'Northern Panhandle', 113: 'Potomac Highlands', 114: 'Northern Panhandle', 115: 'Kanawha Valley',
  116: 'Mountain State', 117: 'Northern Panhandle', 118: 'Coalfields', 119: 'Mountain State', 120: 'Northern Panhandle',
  121: 'Kanawha Valley', 122: 'Mountain State', 123: 'Coalfields', 124: 'Kanawha Valley', 125: 'Mountain State',
  126: 'Coalfields', 127: 'Mon Valley', 128: 'Kanawha Valley',

  201: 'Potomac Highlands', 202: 'Northern Panhandle', 203: 'Coalfields', 204: 'Mountain State', 205: 'Coalfields',
  206: 'Coalfields', 207: 'Mountain State', 208: 'Coalfields', 209: 'Coalfields', 210: 'Mountain State', 211: 'Coalfields',
  212: 'Kanawha Valley', 213: 'Mountain State', 214: 'Mid-Ohio Valley', 215: 'Coalfields', 216: 'Mountain State',

  301: 'Coalfields', 302: 'Northern Panhandle', 303: 'Northern Panhandle', 304: 'Kanawha Valley',
};

export const WV_TEAMS: { [key in WVClass]: { id: number; name: string }[] } = {
  'AAAA': [
    { id: 1, name: 'Martinsburg High School' },
    { id: 2, name: 'Morgantown High School' },
    { id: 3, name: 'University High School' },
    { id: 4, name: 'George Washington High School' },
    { id: 5, name: 'Huntington High School' },
    { id: 6, name: 'Cabell Midland High School' },
    { id: 7, name: 'Wheeling Park High School' },
    { id: 8, name: 'Spring Mills High School' },
    { id: 9, name: 'Parkersburg High School' },
    { id: 10, name: 'Parkersburg South High School' },
    { id: 11, name: 'Hurricane High School' },
    { id: 12, name: 'Woodrow Wilson High School' },
    { id: 13, name: 'Jefferson High School' },
    { id: 14, name: 'Musselman High School' },
    { id: 15, name: 'Hedgesville High School' },
    { id: 16, name: 'Washington High School' },
    { id: 17, name: 'Buckhannon-Upshur High School' },
    { id: 18, name: 'Riverside High School' },
    { id: 19, name: 'Oak Hill High School' },
    { id: 20, name: 'Preston High School' },
  ],
  'AAA': [
    { id: 101, name: 'Bridgeport High School' },
    { id: 102, name: 'Fairmont Senior High School' },
    { id: 103, name: 'Princeton Senior High School' },
    { id: 104, name: 'Herbert Hoover High School' },
    { id: 105, name: 'Robert C. Byrd High School' },
    { id: 106, name: 'South Charleston High School' },
    { id: 107, name: 'North Marion High School' },
    { id: 108, name: 'Ripley High School' },
    { id: 109, name: 'Nitro High School' },
    { id: 110, name: 'Elkins High School' },
    { id: 111, name: 'Grafton High School' },
    { id: 112, name: 'John Marshall High School' },
    { id: 113, name: 'Keyser High School' },
    { id: 114, name: 'Brooke High School' },
    { id: 115, name: 'Chapmanville High School' },
    { id: 116, name: 'Shady Spring High School' },
    { id: 117, name: 'Pikeview High School' },
    { id: 118, name: 'Winfield High School' },
    { id: 119, name: 'Nicholas County High School' },
    { id: 120, name: 'Lewis County High School' },
    { id: 121, name: 'Capital High School' },
    { id: 122, name: 'St. Albans High School' },
    { id: 123, name: 'Greenbrier East High School' },
    { id: 124, name: 'Hampshire High School' },
    { id: 125, name: 'East Fairmont High School' },
    { id: 126, name: 'Lincoln County High School' },
    { id: 127, name: 'Point Pleasant High School' },
    { id: 128, name: 'Spring Valley High School' },
  ],
  'AA': [
    { id: 201, name: 'Frankfort High School' },
    { id: 202, name: 'Williamstown High School' },
    { id: 203, name: 'Sissonville High School' },
    { id: 204, name: 'Independence High School' },
    { id: 205, name: 'Moorefield High School' },
    { id: 206, name: 'Roane County High School' },
    { id: 207, name: 'Philip Barbour High School' },
    { id: 208, name: 'Mingo Central High School' },
    { id: 209, name: 'Clay County High School' },
    { id: 210, name: 'South Harrison High School' },
    { id: 211, name: 'James Monroe High School' },
    { id: 212, name: 'Logan High School' },
    { id: 213, name: 'Westside High School' },
    { id: 214, name: 'Doddridge County High School' },
    { id: 215, name: 'Petersburg High School' },
    { id: 216, name: 'Bluefield High School' },
  ],
  'A': [
    { id: 301, name: 'Wahama High School' },
    { id: 302, name: 'Wheeling Central Catholic High School' },
    { id: 303, name: 'Cameron High School' },
    { id: 304, name: 'Charleston Catholic High School' },
  ],
};

const allWVTeams = Object.values(WV_TEAMS).flat();
if (new Set(allWVTeams.map(team => team.id)).size !== allWVTeams.length) {
  throw new Error('WV team IDs must be unique across all classifications');
}
if (new Set(allWVTeams.map(team => team.name)).size !== allWVTeams.length) {
  throw new Error('WV team names must be unique across all classifications');
}

export const RIVALRIES: Record<number, number> = {
  1: 15, // Martinsburg vs Hedgesville
  9: 10, // Parkersburg vs Parkersburg South
  202: 201, // Williamstown vs Frankfort
  201: 202, // Frankfort vs Williamstown
};

export const POWERHOUSE_TEAMS: number[] = [1, 2, 5, 6, 9, 10, 101, 102, 115, 201, 202, 204, 214, 216]; // Real WV power programs and rivalries

export const OTHER_WV_TEAM_NAMES: string[] = [
  "John Marshall Monarchs", "Brooke Bruins", "Princeton Tigers",
  "Point Pleasant Big Blacks", "Wayne Pioneers", "Sissonville Indians", "Nicholas County Grizzlies",
  "Independence Patriots", "Shady Spring Tigers", "Frankfort Falcons", "Grafton Bearcats",
  "East Hardy Cougars", "Pendleton County Wildcats", "Moorefield Yellow Jackets", "South Harrison Hawks"
];

export const FIRST_NAMES: string[] = [
  "Michael", "Chris", "Matt", "David", "James", "John", "Robert", "Daniel", "William", "Anthony",
  "Kevin", "Brian", "Mark", "Jason", "Jeff", "Ryan", "Eric", "Steve", "Tim", "Paul", "Jaylen",
  "Deion", "Marcus", "Andre", "Jamal", "Trey", "Kyle", "Caleb", "Elijah", "Jordan", "Xavier"
];

export const LAST_NAMES: string[] = [
  "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez",
  "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin",
  "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson"
];

export const STAFF_FIRST_NAMES: string[] = [
    "Bill", "Vince", "Tom", "Andy", "Sean", "Pete", "Mike", "John", "Kyle", "Nick", "Don"
];

export const STAFF_LAST_NAMES: string[] = [
    "Belichick", "Lombardi", "Landry", "Reid", "McVay", "Carroll", "Tomlin", "Harbaugh", "Shanahan", "Saban", "Shula"
];