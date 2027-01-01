/*
 * NFL data for the 2026 season: scores, schedule notes, Vegas totals, byes and
 * last season's records. Nothing in here belongs to the pool; who owns which
 * team lives in league.js.
 *
 * Updating during a week: add each finished game to that week's part of RESULTS
 * (away home awayScore homeScore) and remove it from PENDING.
 * Starting a new week: add a '/' and the first results to RESULTS and list the
 * rest of that week's games in PENDING under the new week number.
 */
window.NFL = {
  SEASON_START: '2026-09-10', // Thursday of Week 1. Week date ranges are measured from this anchor.
  SEASON_WEEKS: 18,
  GAMES: 17,

  // Results by week: away home awayScore homeScore. Add a week by appending '/...' with its games.
  RESULTS: 'BUF HOU 36 31,TB CIN 27 33,CLE JAX 10 34,NE SEA 10 13,MIA LV 13 27,GB MIN 22 39,BAL IND 41 23,WAS PHI 22 24,ATL PIT 13 20,NYJ TEN 23 10,NO DET 30 31,DEN KC 10 31,DAL NYG 20 28,CHI CAR 59 37,ARI LAC 26 14,SF LAR 27 7' +
    '/DET BUF 31 41,PHI TEN 24 20,PIT NE 3 20,MIN CHI 9 3,CAR ATL 34 3,GB NYJ 20 17,NO BAL 24 17,CIN HOU 20 6,CLE TB 23 19,JAX DEN 13 20,LV LAC 26 14,SEA ARI 31 7,MIA SF 13 35,WAS DAL 20 37,IND KC 30 33,NYG LAR 6 28' +
    '/ATL GB 35 14,HOU IND 17 19,KC MIA 24 10,LAC BUF 16 24,TEN NYG 7 12,CIN PIT 27 30,SEA WAS 31 33,NE JAX 6 35,CAR CLE 18 21,NYJ DET 24 31,ARI SF 30 36,MIN TB 23 16,LV NO 35 27,BAL DAL 34 31,LAR DEN 26 30,PHI CHI 7 27' +
    '/PIT CLE 24 27,IND WAS 30 13,NE BUF 29 26,ARI NYG 24 36,NYJ CHI 12 23,TEN BAL 18 24,GB TB 17 14,DAL HOU 34 30,JAX CIN 22 17,LAR PHI 24 20,MIA MIN 10 15,DEN SF 14 24,LAC SEA 23 30,KC LV 30 27,DET CAR 26 32,ATL NO 45 24' +
    '/TB DAL 24 16,PHI JAX 17 19,CHI GB 7 31,HOU TEN 26 3,CIN MIA 31 24,LV NE 17 45,MIN NO 23 13,CLE NYJ 12 17,IND PIT 22 34,NYG WAS 27 27,DEN LAC 23 17,DET ARI 45 21,SF SEA 32 29,BAL ATL 30 23,BUF LAR 37 34' +
    '/SEA DEN 14 17,HOU JAX 34 31,CHI ATL 31 23,BAL CLE 10 13,TEN IND 26 20,NYJ NE 19 26,NO NYG 34 27,CAR PHI 25 14,PIT TB 26 19,ARI LAR 18 16,LAC KC 6 22,BUF LV 33 30,DAL GB 13 23,WAS SF 17 23' +
    '/NE CHI 24 30,PIT NO 16 10,SF ATL 20 29,CLE TEN 27 24,IND MIN 10 16,MIA NYJ 28 25,TB CAR 43 13,CIN BAL 35 13,NYG HOU 27 21,DEN ARI 30 16,GB DET 17 20,LAR LV 35 21,KC SEA 3 20,DAL PHI 38 21' +
    '/CAR GB 19 27,BAL BUF 10 36,TEN CIN 36 43,ARI DAL 33 30,MIN DET 15 19,LV NYJ 38 33,CLE PIT 6 27,ATL TB 0 16,IND JAX 7 42,LAC LAR 9 24,KC DEN 24 28,NE MIA 24 19,PHI WAS 10 27,CHI SEA 34 17' +
    '/JAX BAL 33 10,CIN ATL 34 17,DAL IND 27 23,NYJ KC 12 35,DET MIA 19 9,CLE NO 22 23,NYG PHI 19 11,LAR WAS 20 13,DEN CAR 26 21,HOU LAC 44 22,GB NE 45 27,LV SF 17 38,ARI SEA 3 17,TB CHI 24 27,BUF MIN 23 6' +
    '/WAS NYG 24 21,NE DET 10 35,KC ATL 35 13,HOU CLE 24 27,MIN GB 30 10,JAX TEN 40 23,MIA IND 22 24,CAR NO 20 17,BUF NYJ 31 12,SEA LV 21 13,LAR ARI 34 6,SF DAL 46 40,PIT CIN 18 38,LAC BAL 23 20' +
    '/IND HOU 3 26,MIA BUF 9 26,NO CHI 13 21,TEN DAL 30 51,TB DET 21 31,ARI KC 7 34,PIT PHI 16 19,BAL CAR 33 35,NYJ LAC 27 24,LV DEN 24 38,JAX NYG 18 23,MIN SF 10 35,CIN WAS 20 22' +
    '/GB LAR 13 26,CHI DET 39 35,PHI DAL 39 38,KC BUF 10 13,DEN PIT 5 27,NO CIN 9 19,NYG IND 34 30,NYJ MIA 23 12,ATL MIN 14 28,TEN JAX 20 37,BAL HOU 23 26,NE LAC 35 10,WAS ARI 27 17,SEA SF 17 20,LV CLE 16 13,CAR TB 38 20' +
    '/KC LAR 17 10,DET ATL 20 12,JAX CHI 9 27,CIN CLE 10 27,WAS TEN 20 27,GB NO 33 20,SF NYG 33 23,LAC TB 12 20,MIA DEN 10 41,PHI ARI 38 39,CAR MIN 17 30,BUF NE 24 26,HOU PIT 10 13,DAL SEA 10 36' +
    '/MIN NE 10 9,KC CIN 20 30,ATL CLE 13 27,TEN DET 24 31,CHI MIA 29 23,DEN NYJ 24 22,IND PHI 27 0,HOU WAS 19 22,NO CAR 35 52,TB BAL 33 32,LAC LV 41 18,LAR SF 12 27,NYG SEA 10 38,BUF GB 40 37,PIT JAX 9 27' +
    '/SF LAC 31 21,SEA PHI 25 17,CHI BUF 28 34,MIA GB 7 28,IND TEN 14 20,CLE NYG 13 21,BAL PIT 13 13,NO TB 32 20,ATL WAS 22 21,CIN CAR 20 45,JAX HOU 16 10,NYJ ARI 35 14,DEN LV 31 30,DAL LAR 23 30,DET MIN 27 24,NE KC 23 20' +
    '/HOU PHI 17 13,GB CHI 19 21,BUF DEN 24 20,LAR SEA 13 20,CIN IND 41 23,WAS MIN 17 10,TB ATL 26 9,LAC MIA 22 20,ARI NO 16 41,NE NYJ 0 34,CAR PIT 16 6,CLE BAL 20 23,TEN LV 10 16,SF KC 9 20,JAX DAL 30 24,NYG DET 10 17' +
    '/BAL CIN 30 37',

  // Games of an in-progress week that haven't finished: [day and time, away, home].
  // When the week is over, add its last games to RESULTS and empty its PENDING entry.
  // Week 17 is in progress.
  PENDING: {
    17: [['Sat 4:30', 'WAS', 'JAX'], ['Sat 8:00', 'KC', 'LAC'],
      ['Sun 1:00', 'NO', 'ATL'], ['Sun 1:00', 'IND', 'CLE'], ['Sun 1:00', 'NYG', 'DAL'],
      ['Sun 1:00', 'PIT', 'TEN'], ['Sun 1:00', 'BUF', 'MIA'], ['Sun 1:00', 'MIN', 'NYJ'],
      ['Sun 1:00', 'LAR', 'TB'], ['Sun 1:00', 'SEA', 'CAR'], ['Sun 4:05', 'LV', 'ARI'],
      ['Sun 4:25', 'DET', 'CHI'], ['Sun 4:25', 'PHI', 'SF'], ['Sun 8:20', 'DEN', 'NE'],
      ['Mon 8:15', 'HOU', 'GB']]
  },

  // Each week's games: [day and time ET, away, home]. Next week's feeds the previews and the rooting guide;
  // past weeks' give the write-ups their game days.
  // London and other neutral-site games list the designated home team second.
  SCHEDULE: {
    1: [['Wed 8:20', 'NE', 'SEA'], ['Thu 8:35 · Melbourne', 'SF', 'LAR'], ['Sun 1:00', 'TB', 'CIN'], ['Sun 1:00', 'NO', 'DET'],
      ['Sun 1:00', 'NYJ', 'TEN'], ['Sun 1:00', 'BAL', 'IND'], ['Sun 1:00', 'ATL', 'PIT'], ['Sun 1:00', 'CHI', 'CAR'],
      ['Sun 1:00', 'CLE', 'JAX'], ['Sun 1:00', 'BUF', 'HOU'], ['Sun 4:25', 'MIA', 'LV'], ['Sun 4:25', 'GB', 'MIN'],
      ['Sun 4:25', 'WAS', 'PHI'], ['Sun 4:25', 'ARI', 'LAC'], ['Sun 8:20', 'DAL', 'NYG'], ['Mon 8:15', 'DEN', 'KC']],
    4: [['Thu 8:15', 'PIT', 'CLE'], ['Sun 9:30 a.m. · London', 'IND', 'WAS'], ['Sun 1:00', 'DAL', 'HOU'], ['Sun 1:00', 'NYJ', 'CHI'],
      ['Sun 1:00', 'JAX', 'CIN'], ['Sun 1:00', 'TEN', 'BAL'], ['Sun 1:00', 'ARI', 'NYG'], ['Sun 1:00', 'LAR', 'PHI'],
      ['Sun 1:00', 'GB', 'TB'], ['Sun 1:00', 'NE', 'BUF'], ['Sun 4:05', 'MIA', 'MIN'], ['Sun 4:25', 'DEN', 'SF'],
      ['Sun 4:25', 'LAC', 'SEA'], ['Sun 4:25', 'KC', 'LV'], ['Sun 8:20', 'DET', 'CAR'], ['Mon 8:15', 'ATL', 'NO']],
    5: [['Thu 8:15', 'TB', 'DAL'], ['Sun 9:30 a.m. · London', 'PHI', 'JAX'], ['Sun 1:00', 'CHI', 'GB'], ['Sun 1:00', 'HOU', 'TEN'],
      ['Sun 1:00', 'CIN', 'MIA'], ['Sun 1:00', 'LV', 'NE'], ['Sun 1:00', 'MIN', 'NO'], ['Sun 1:00', 'CLE', 'NYJ'],
      ['Sun 1:00', 'IND', 'PIT'], ['Sun 1:00', 'NYG', 'WAS'], ['Sun 4:05', 'DEN', 'LAC'], ['Sun 4:25', 'DET', 'ARI'],
      ['Sun 4:25', 'SF', 'SEA'], ['Sun 8:20', 'BAL', 'ATL'], ['Mon 8:15', 'BUF', 'LAR']],
    6: [['Thu 8:15', 'SEA', 'DEN'], ['Sun 9:30 a.m. · London', 'HOU', 'JAX'], ['Sun 1:00', 'CHI', 'ATL'], ['Sun 1:00', 'BAL', 'CLE'],
      ['Sun 1:00', 'TEN', 'IND'], ['Sun 1:00', 'NYJ', 'NE'], ['Sun 1:00', 'NO', 'NYG'], ['Sun 1:00', 'CAR', 'PHI'],
      ['Sun 1:00', 'PIT', 'TB'], ['Sun 4:05', 'ARI', 'LAR'], ['Sun 4:25', 'LAC', 'KC'], ['Sun 4:25', 'BUF', 'LV'],
      ['Sun 8:20', 'DAL', 'GB'], ['Mon 8:15', 'WAS', 'SF']],
    7: [['Thu 8:15', 'NE', 'CHI'], ['Sun 9:30 a.m. · Paris', 'PIT', 'NO'], ['Sun 1:00', 'SF', 'ATL'], ['Sun 1:00', 'CLE', 'TEN'],
      ['Sun 1:00', 'IND', 'MIN'], ['Sun 1:00', 'MIA', 'NYJ'], ['Sun 1:00', 'TB', 'CAR'], ['Sun 1:00', 'CIN', 'BAL'],
      ['Sun 1:00', 'NYG', 'HOU'], ['Sun 4:05', 'DEN', 'ARI'], ['Sun 4:25', 'GB', 'DET'], ['Sun 4:25', 'LAR', 'LV'],
      ['Sun 8:20', 'KC', 'SEA'], ['Mon 8:15', 'DAL', 'PHI']],
    8: [['Thu 8:15', 'CAR', 'GB'], ['Sun 1:00', 'BAL', 'BUF'], ['Sun 1:00', 'TEN', 'CIN'], ['Sun 1:00', 'ARI', 'DAL'],
      ['Sun 1:00', 'MIN', 'DET'], ['Sun 1:00', 'LV', 'NYJ'], ['Sun 1:00', 'CLE', 'PIT'], ['Sun 1:00', 'ATL', 'TB'],
      ['Sun 1:00', 'IND', 'JAX'], ['Sun 4:05', 'LAC', 'LAR'], ['Sun 4:25', 'KC', 'DEN'], ['Sun 4:25', 'NE', 'MIA'],
      ['Sun 8:20', 'PHI', 'WAS'], ['Mon 8:15', 'CHI', 'SEA']],
    9: [['Thu 8:15', 'JAX', 'BAL'], ['Sun 9:30 a.m. · Madrid', 'CIN', 'ATL'], ['Sun 1:00', 'DAL', 'IND'], ['Sun 1:00', 'NYJ', 'KC'],
      ['Sun 1:00', 'DET', 'MIA'], ['Sun 1:00', 'CLE', 'NO'], ['Sun 1:00', 'NYG', 'PHI'], ['Sun 1:00', 'LAR', 'WAS'],
      ['Sun 1:00', 'DEN', 'CAR'], ['Sun 4:05', 'HOU', 'LAC'], ['Sun 4:25', 'GB', 'NE'], ['Sun 4:25', 'LV', 'SF'],
      ['Sun 4:25', 'ARI', 'SEA'], ['Sun 8:20', 'TB', 'CHI'], ['Mon 8:15', 'BUF', 'MIN']],
    10: [['Thu 8:15', 'WAS', 'NYG'], ['Sun 9:30 a.m. · Munich', 'NE', 'DET'], ['Sun 1:00', 'KC', 'ATL'], ['Sun 1:00', 'HOU', 'CLE'],
      ['Sun 1:00', 'MIN', 'GB'], ['Sun 1:00', 'JAX', 'TEN'], ['Sun 1:00', 'MIA', 'IND'], ['Sun 1:00', 'CAR', 'NO'],
      ['Sun 1:00', 'BUF', 'NYJ'], ['Sun 4:05', 'SEA', 'LV'], ['Sun 4:05', 'LAR', 'ARI'], ['Sun 4:25', 'SF', 'DAL'],
      ['Sun 8:20', 'PIT', 'CIN'], ['Mon 8:15', 'LAC', 'BAL']],
    11: [['Thu 8:15', 'IND', 'HOU'], ['Sun 1:00', 'MIA', 'BUF'], ['Sun 1:00', 'NO', 'CHI'], ['Sun 1:00', 'TEN', 'DAL'],
      ['Sun 1:00', 'TB', 'DET'], ['Sun 1:00', 'ARI', 'KC'], ['Sun 1:00', 'PIT', 'PHI'], ['Sun 1:00', 'BAL', 'CAR'],
      ['Sun 4:05', 'NYJ', 'LAC'], ['Sun 4:25', 'LV', 'DEN'], ['Sun 4:25', 'JAX', 'NYG'], ['Sun 8:20 · Mexico City', 'MIN', 'SF'],
      ['Mon 8:15', 'CIN', 'WAS']],
    12: [['Wed 8:00', 'GB', 'LAR'], ['Thu 1:00', 'CHI', 'DET'], ['Thu 4:30', 'PHI', 'DAL'], ['Thu 8:20', 'KC', 'BUF'],
      ['Fri 3:00', 'DEN', 'PIT'], ['Sun 1:00', 'NO', 'CIN'], ['Sun 1:00', 'NYG', 'IND'], ['Sun 1:00', 'NYJ', 'MIA'],
      ['Sun 1:00', 'ATL', 'MIN'], ['Sun 1:00', 'TEN', 'JAX'], ['Sun 1:00', 'BAL', 'HOU'], ['Sun 4:05', 'NE', 'LAC'],
      ['Sun 4:25', 'WAS', 'ARI'], ['Sun 4:25', 'SEA', 'SF'], ['Sun 8:20', 'LV', 'CLE'], ['Mon 8:15', 'CAR', 'TB']],
    13: [['Thu 8:15', 'KC', 'LAR'], ['Sun 1:00', 'DET', 'ATL'], ['Sun 1:00', 'JAX', 'CHI'], ['Sun 1:00', 'CIN', 'CLE'],
      ['Sun 1:00', 'WAS', 'TEN'], ['Sun 1:00', 'GB', 'NO'], ['Sun 1:00', 'SF', 'NYG'], ['Sun 1:00', 'LAC', 'TB'],
      ['Sun 4:05', 'MIA', 'DEN'], ['Sun 4:05', 'PHI', 'ARI'], ['Sun 4:25', 'CAR', 'MIN'], ['Sun 4:25', 'BUF', 'NE'],
      ['Sun 8:20', 'HOU', 'PIT'], ['Mon 8:15', 'DAL', 'SEA']],
    14: [['Thu 8:15', 'MIN', 'NE'], ['Sun 1:00', 'KC', 'CIN'], ['Sun 1:00', 'ATL', 'CLE'], ['Sun 1:00', 'TEN', 'DET'],
      ['Sun 1:00', 'CHI', 'MIA'], ['Sun 1:00', 'DEN', 'NYJ'], ['Sun 1:00', 'IND', 'PHI'], ['Sun 1:00', 'HOU', 'WAS'],
      ['Sun 1:00', 'NO', 'CAR'], ['Sun 1:00', 'TB', 'BAL'], ['Sun 4:05', 'LAC', 'LV'], ['Sun 4:25', 'LAR', 'SF'],
      ['Sun 4:25', 'NYG', 'SEA'], ['Sun 8:20', 'BUF', 'GB'], ['Mon 8:15', 'PIT', 'JAX']],
    15: [['Thu 8:15', 'SF', 'LAC'], ['Sat 5:00', 'SEA', 'PHI'], ['Sat 8:20', 'CHI', 'BUF'], ['Sun 1:00', 'MIA', 'GB'],
      ['Sun 1:00', 'IND', 'TEN'], ['Sun 1:00', 'CLE', 'NYG'], ['Sun 1:00', 'BAL', 'PIT'], ['Sun 1:00', 'NO', 'TB'],
      ['Sun 1:00', 'ATL', 'WAS'], ['Sun 1:00', 'CIN', 'CAR'], ['Sun 1:00', 'JAX', 'HOU'], ['Sun 4:05', 'NYJ', 'ARI'],
      ['Sun 4:25', 'DEN', 'LV'], ['Sun 4:25', 'DAL', 'LAR'], ['Sun 8:20', 'DET', 'MIN'], ['Mon 8:15', 'NE', 'KC']],
    16: [['Thu 8:15', 'HOU', 'PHI'], ['Fri 1:00', 'GB', 'CHI'], ['Fri 4:30', 'BUF', 'DEN'], ['Fri 8:15', 'LAR', 'SEA'],
      ['Sat 4:30', 'CIN', 'IND'], ['Sat 8:00', 'WAS', 'MIN'], ['Sun 1:00', 'TB', 'ATL'], ['Sun 1:00', 'LAC', 'MIA'],
      ['Sun 1:00', 'ARI', 'NO'], ['Sun 1:00', 'NE', 'NYJ'], ['Sun 1:00', 'CAR', 'PIT'], ['Sun 1:00', 'CLE', 'BAL'],
      ['Sun 4:05', 'TEN', 'LV'], ['Sun 4:25', 'SF', 'KC'], ['Sun 8:20', 'JAX', 'DAL'], ['Mon 8:15', 'NYG', 'DET']],
    17: [['Thu 8:15', 'BAL', 'CIN'], ['Sat 4:30', 'WAS', 'JAX'], ['Sat 8:00', 'KC', 'LAC'],
      ['Sun 1:00', 'NO', 'ATL'], ['Sun 1:00', 'IND', 'CLE'], ['Sun 1:00', 'NYG', 'DAL'],
      ['Sun 1:00', 'PIT', 'TEN'], ['Sun 1:00', 'BUF', 'MIA'], ['Sun 1:00', 'MIN', 'NYJ'],
      ['Sun 1:00', 'LAR', 'TB'], ['Sun 1:00', 'SEA', 'CAR'], ['Sun 4:05', 'LV', 'ARI'],
      ['Sun 4:25', 'DET', 'CHI'], ['Sun 4:25', 'PHI', 'SF'], ['Sun 8:20', 'DEN', 'NE'],
      ['Mon 8:15', 'HOU', 'GB']]
  },

  NICK: { ARI: 'Cardinals', ATL: 'Falcons', BAL: 'Ravens', BUF: 'Bills', CAR: 'Panthers', CHI: 'Bears', CIN: 'Bengals', CLE: 'Browns', DAL: 'Cowboys', DEN: 'Broncos', DET: 'Lions', GB: 'Packers', HOU: 'Texans', IND: 'Colts', JAX: 'Jaguars', KC: 'Chiefs', LAC: 'Chargers', LAR: 'Rams', LV: 'Raiders', MIA: 'Dolphins', MIN: 'Vikings', NE: 'Patriots', NO: 'Saints', NYG: 'Giants', NYJ: 'Jets', PHI: 'Eagles', PIT: 'Steelers', SEA: 'Seahawks', SF: '49ers', TB: 'Buccaneers', TEN: 'Titans', WAS: 'Commanders' },
  // Preseason win totals, as listed on the league's roster sheet
  VEGAS: { BUF: 10.5, CIN: 9.5, TB: 8.5, CLE: 5.5, SEA: 10.5, LV: 5.5, GB: 10.5, IND: 7.5, PHI: 10.5, JAX: 8.5, PIT: 8.5, TEN: 6.5, BAL: 11.5, DET: 10.5, MIN: 8.5, ATL: 7.5, KC: 10.5, NYG: 7.5, HOU: 9.5, CAR: 7.5, NYJ: 5.5, DEN: 9.5, NE: 9.5, NO: 7.5, CHI: 9.5, ARI: 4.5, LAR: 11.5, DAL: 8.5, SF: 10.5, LAC: 9.5, WAS: 7.5, MIA: 4.5 },
  BYE: { CAR: 5, KC: 5, CIN: 6, DET: 6, MIA: 6, MIN: 6, BUF: 7, JAX: 7, LAC: 7, WAS: 7, HOU: 8, NO: 8, NYG: 8, SF: 8, PIT: 9, TEN: 9, CHI: 10, DEN: 10, PHI: 10, TB: 10, ATL: 11, CLE: 11, GB: 11, LAR: 11, NE: 11, SEA: 11, BAL: 13, IND: 13, LV: 13, NYJ: 13, ARI: 14, DAL: 14 },

  // 2025 regular season [wins, losses, ties]
  LAST: { SEA: [14, 3, 0], NE: [14, 3, 0], DEN: [14, 3, 0], JAX: [13, 4, 0], LAR: [12, 5, 0], BUF: [12, 5, 0], HOU: [12, 5, 0], SF: [12, 5, 0], PHI: [11, 6, 0], LAC: [11, 6, 0], CHI: [11, 6, 0], PIT: [10, 7, 0], GB: [9, 7, 1], DET: [9, 8, 0], MIN: [9, 8, 0], IND: [8, 9, 0], BAL: [8, 9, 0], TB: [8, 9, 0], ATL: [8, 9, 0], CAR: [8, 9, 0], DAL: [7, 9, 1], MIA: [7, 10, 0], KC: [6, 11, 0], NO: [6, 11, 0], CIN: [6, 11, 0], WAS: [5, 12, 0], CLE: [5, 12, 0], NYG: [4, 13, 0], ARI: [3, 14, 0], LV: [3, 14, 0], TEN: [3, 14, 0], NYJ: [3, 14, 0] },
  // 2025 playoffs, round by round. Conference games are [label, away, home].
  PLAYOFFS_2025: {
    wildCard: ['LAR', 'CHI', 'BUF', 'SF', 'NE', 'HOU'],
    divisional: ['DEN', 'SEA', 'NE', 'LAR'],
    byes: ['DEN', 'SEA'],
    conference: [['AFC Championship', 'NE', 'DEN'], ['NFC Championship', 'LAR', 'SEA']],
    conferenceWinners: ['NE', 'SEA'],
    champion: 'SEA',
    ending: 'Seattle beat the Rams 31-27, New England beat Denver 10-7, and Seattle won the Super Bowl 29-13.'
  }
};
