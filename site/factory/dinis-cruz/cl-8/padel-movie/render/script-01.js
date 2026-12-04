/* Script 01, "Left or right?", draft 2 (scripts/01-left-or-right.md): sourced lines only, after the padel cell's
   line-by-line check of draft 1 (3ba1d54). The unsourced spine (who builds, who finishes), the quiz and the side rule are gone.
   Plays in the studio's padel-play/1 notation; positions and timings illustrative, as in the studio's library.
   A1 yellow (left side), A2 cyan (right side), the far pair grey. The bandeja play is the studio's own
   bandeja-and-recovery (Site__Sport__Padel site/tactics/plays.js), re-coloured. */
(function () {
  'use strict';
  const players = (lefty) => [
    { id: 'A1', team: 'A', label: ' ', color: '#FFC93C' }, { id: 'A2', team: 'A', label: ' ', color: '#3CD7FF', lefty: !!lefty },
    { id: 'B1', team: 'B', label: ' ' }, { id: 'B2', team: 'B', label: ' ' }];
  const play = (keys, lefty) => ({ notation: 'padel-play/1', players: players(lefty), keys });
  const plays = {
    walk: play([
      { t: 0, p: { A1: [4.6, 19.4], A2: [5.4, 19.4], B1: [2.5, 3], B2: [7.5, 3] } },
      { t: 2.2, p: { A1: [2.5, 17], A2: [7.5, 17] } },
      { t: 6, p: { A1: [2.5, 17], A2: [7.5, 17] } }]),
    rightReturn: play([
      { t: 0, p: { A1: [3, 16], A2: [7.4, 17.6], B1: [2.6, 1], B2: [7.4, 7] }, ball: { x: 2.7, y: 1, z: 1, ev: 'hit', by: 'B1', shot: 'serve' } },
      { t: 0.9, ball: { x: 7, y: 14.2, z: 0, ev: 'bounce', arc: 0.6 } },
      { t: 1.4, p: { A2: [7.5, 17.5] }, ball: { x: 7.4, y: 17.3, z: 0.9, ev: 'hit', by: 'A2', shot: 'drive', arc: 0.5 } },
      { t: 2.5, p: { B1: [2.6, 2], A1: [3, 15] }, ball: { x: 3, y: 4, z: 0, ev: 'bounce', arc: 0.9 } },
      { t: 3.2, p: { B1: [2.8, 2.2] }, ball: { x: 2.9, y: 2.4, z: 0.8, ev: 'hit', by: 'B1', shot: 'defence', arc: 0.4 } },
      { t: 4.4, p: { A2: [7.2, 17.2] }, ball: { x: 7.2, y: 17, z: 1.4, ev: 'hit', by: 'A2', shot: 'lob', arc: 0.3 } },
      { t: 6, ball: { x: 3, y: 1.5, z: 0, ev: 'bounce', arc: 5 } }]),
    bandeja: play([
      { t: 0, p: { A1: [2.8, 13], A2: [7.2, 13], B1: [2.5, 2.2], B2: [7.5, 2.2] }, ball: { x: 2.6, y: 2.2, z: 0.8, ev: 'hit', by: 'B1', shot: 'lob' } },
      { t: 1.6, p: { A1: [3.1, 15.6], A2: [7, 14] } },
      { t: 1.8, p: { B1: [2.8, 2.5] }, ball: { x: 3, y: 15.3, z: 2.7, ev: 'hit', by: 'A1', shot: 'bandeja', arc: 4.5 } },
      { t: 3, p: { A1: [2.9, 13.2], A2: [7, 13], B2: [8, 1.5] }, ball: { x: 8.4, y: 3, z: 0, ev: 'bounce', arc: 0.7 } },
      { t: 3.4, p: { B2: [8.2, 1.3] }, ball: { x: 8.7, y: 0, z: 0.7, ev: 'wall', arc: 0.15 } },
      { t: 4, p: { A1: [2.9, 13], A2: [7.1, 13], B1: [3, 3], B2: [8.1, 1.2] }, ball: { x: 8.1, y: 1.1, z: 0.8, ev: 'hit', by: 'B2', shot: 'defence', arc: 0.15 } },
      { t: 5.2, p: { A2: [6.6, 12.9] }, ball: { x: 6.4, y: 13, z: 1.1, ev: 'hit', by: 'A2', shot: 'volley', arc: 1.6 } },
      { t: 6, ball: { x: 2.4, y: 4.6, z: 0, ev: 'bounce', arc: 0.3 } }]),
    middle: play([
      { t: 0, p: { A1: [3, 13.5], A2: [7, 13.5], B1: [2.5, 2.5], B2: [7.5, 2.5] }, ball: { x: 2.6, y: 2.6, z: 0.8, ev: 'hit', by: 'B1', shot: 'drive' } },
      { t: 0.9, p: { A1: [3.8, 13.3] }, ball: { x: 4.9, y: 13.2, z: 1, ev: 'hit', by: 'A1', shot: 'volley', arc: 0.2 } },
      { t: 1.8, p: { B2: [6.6, 2.6], A1: [3, 13.5] }, ball: { x: 5.2, y: 2.8, z: 0.8, ev: 'hit', by: 'B2', shot: 'drive', arc: 0.3 } },
      { t: 2.7, p: { A2: [6.1, 13.3] }, ball: { x: 5.1, y: 13.2, z: 1, ev: 'hit', by: 'A2', shot: 'volley', arc: 0.2 } },
      { t: 3.6, p: { B1: [4, 2.6], A2: [7, 13.5] }, ball: { x: 4.8, y: 2.8, z: 0.8, ev: 'hit', by: 'B1', shot: 'drive', arc: 0.3 } },
      { t: 4.5, p: { A1: [3.9, 13.3] }, ball: { x: 5, y: 13.2, z: 1, ev: 'hit', by: 'A1', shot: 'volley', arc: 0.2 } },
      { t: 6, ball: { x: 5, y: 3, z: 0, ev: 'bounce', arc: 0.3 } }]),
    middleLefty: null
  };
  plays.middleLefty = Object.assign({}, plays.middle, { players: players(true) });
  const FH = -Math.PI / 2 + 0.55, BH = -Math.PI / 2 - 0.55; // screen angles in the top view: forward-right, forward-left
  const Z = { zoom: 1.6, focusY: 13 };
  window.REEL = {
    stamp: 'DRAFT 3 · NOT FOR POSTING · DRAWN IN CODE WITH PADEL STUDIO',
    plays,
    beats: [
      { d: 3, bg: 'night', head: ['IN A PAIR', 'ONE LEFT, ONE RIGHT'], cap: 'LEFT OR RIGHT?', key: 'LEFT RIGHT?', shot: 'behind', play: 'walk' },
      { d: 3, bg: 'night', accent: 'cyan', head: ['LEFT AND RIGHT', 'SEEN FROM YOUR END'], cap: 'FACING THE NET', key: 'NET', shot: 'behind', play: 'walk', from: 2.5, chips: [{ on: 'A1', text: 'LEFT' }, { on: 'A2', text: 'RIGHT', color: 'cyan' }] },
      { d: 3, bg: 'dark', head: ['THE MIDDLE IS', 'A GREAT TARGET'], cap: 'WHO GOES FOR IT?', key: 'WHO', shot: 'top', play: 'middle', speed: 1.6, middle: true },
      { d: 3, bg: 'dark', accent: 'cyan', head: ['NOBODY SURE', 'WHOSE BALL IT IS'], cap: 'HESITATION, LATE SWINGS, CLASHES', key: 'CLASHES', shot: 'top', play: 'middle', from: 0.6, speed: 0.5, middle: true },
      { d: 3, bg: 'dark', head: ['TWO RIGHT-HANDERS?', 'ON THE LEFT'], cap: 'FOREHAND IN THE MIDDLE', key: 'FOREHAND', shot: 'top', play: 'middle', speed: 0, ...Z, cones: [{ on: 'A1', angle: FH, label: 'FOREHAND' }] },
      { d: 3, bg: 'dark', accent: 'cyan', head: ['ON THE RIGHT', 'BACKHAND IN THE MIDDLE'], cap: 'RIGHT-HANDED ON THE RIGHT', key: 'RIGHT', shot: 'top', play: 'middle', speed: 0, ...Z, cones: [{ on: 'A1', angle: FH, label: 'FOREHAND' }, { on: 'A2', angle: BH, color: 'cyan', label: 'BACKHAND' }] },
      { d: 3, bg: 'dark', head: ['SO THE LEFT PLAYER', 'OFTEN TAKES IT'], cap: 'ON THE FOREHAND', key: 'FOREHAND', shot: 'top', play: 'middle', from: 0.3, speed: 0.6, ...Z, cones: [{ on: 'A1', angle: FH }] },
      { d: 3, bg: 'dark', accent: 'cyan', head: ['OR WHOEVER', 'HIT LAST'], cap: 'JUST AGREE IT FIRST', key: 'AGREE', shot: 'top', play: 'middle', from: 1.8, speed: 0.6, ...Z },
      { d: 3, bg: 'dark', accent: 'cyan', head: ['A LEFT-HANDER', 'ON THE RIGHT?'], cap: 'BOTH FOREHANDS IN THE MIDDLE', key: 'BOTH FOREHANDS', shot: 'top', play: 'middleLefty', speed: 0, ...Z, cones: [{ on: 'A1', angle: FH, label: 'FOREHAND' }, { on: 'A2', angle: BH, color: 'cyan', label: 'FOREHAND' }] },
      { d: 3, bg: 'night', head: ['CLOSE THE MIDDLE', 'TOGETHER'], cap: 'AS A PAIR', key: 'PAIR', shot: 'behind', play: 'middle', from: 0.3, speed: 0.6, chips: [{ on: 'A1', text: 'CLOSE' }, { on: 'A2', text: 'CLOSE', color: 'cyan' }] },
      { d: 3, bg: 'night', accent: 'cyan', head: ['SEND THIS', 'TO YOUR PARTNER'], cap: 'WHO TAKES THE MIDDLE?', key: 'MIDDLE?', shot: 'behind', play: 'walk', from: 3 }
    ]
  };
})();
