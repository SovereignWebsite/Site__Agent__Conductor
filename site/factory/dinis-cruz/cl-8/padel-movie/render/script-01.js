/* SUPERSEDED: draft 1 only; the padel cell's check (cl-8/padel/checks/2026-12-04__movie-format-and-topics.md) found
   beats 2 to 5 and 12 to 14 unsourced. Do not render again before scripts/01-left-or-right.md is revised.
   Script 01, "Left or right?", draft 1: facts NOT yet checked by cl-8.padel.conductor (scripts/01-left-or-right.md).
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
  const FH = -Math.PI / 2 + 0.55, BH = -Math.PI / 2 - 0.55; // screen angles in the top view: right of the player, left of the player
  window.REEL = {
    stamp: 'DRAFT 1 · FACTS BEING CHECKED · DRAWN IN CODE WITH PADEL STUDIO',
    plays,
    beats: [
      { d: 3, bg: 'night', head: ['EVERY PAIR', 'HAS A SIDE'], cap: 'LEFT OR RIGHT?', key: 'LEFT RIGHT?', shot: 'behind', play: 'walk' },
      { d: 3, bg: 'night', accent: 'cyan', head: ['THE RIGHT SIDE', 'STARTS IT'], cap: 'THE RIGHT SIDE', key: 'RIGHT', shot: 'behind', play: 'walk', from: 2.5, chips: [{ on: 'A2', text: 'STEADY', color: 'cyan' }] },
      { d: 3, bg: 'night', accent: 'cyan', head: ['THE RIGHT SIDE', 'KEEPS IT GOING'], cap: 'RETURNS, LOBS, FEW ERRORS', key: 'RETURNS, LOBS,', shot: 'behind', play: 'rightReturn', speed: 1.4, chips: [{ on: 'A2', text: 'RETURNS', color: 'cyan' }, { on: 'A2', text: 'LOBS', color: 'cyan', dy: 70 }] },
      { d: 3, bg: 'warm', head: ['THE LEFT SIDE', 'FINISHES IT'], cap: 'THE LEFT SIDE', key: 'LEFT', shot: 'behind', play: 'bandeja', chips: [{ on: 'A1', text: 'SMASH' }] },
      { d: 3, bg: 'warm', head: ['THE LEFT SIDE', 'TAKES THE HIGH BALLS'], cap: 'OVERHEADS IN THE MIDDLE', key: 'OVERHEADS', shot: 'behind', play: 'bandeja', from: 0.6, chips: [{ on: 'A1', text: 'BANDEJA' }] },
      { d: 3, bg: 'dark', head: ['SO WHY', 'DOES IT MATTER?'], cap: 'IT IS ABOUT THE MIDDLE', key: 'MIDDLE', shot: 'top', play: 'middle', from: 0, speed: 0, middle: true },
      { d: 3, bg: 'dark', accent: 'cyan', head: ['MANY BALLS GO', 'DOWN THE MIDDLE'], cap: 'THROUGH THE MIDDLE', key: 'MIDDLE', shot: 'top', play: 'middle', speed: 1.6 },
      { d: 3, bg: 'dark', head: ['ON THE LEFT', 'FOREHAND IN THE MIDDLE'], cap: 'RIGHT-HANDED ON THE LEFT', key: 'LEFT', shot: 'top', play: 'middle', speed: 0, zoom: 1.6, focusY: 13, cones: [{ on: 'A1', angle: FH, label: 'FOREHAND' }] },
      { d: 3, bg: 'dark', accent: 'cyan', head: ['ON THE RIGHT', 'BACKHAND IN THE MIDDLE'], cap: 'RIGHT-HANDED ON THE RIGHT', key: 'RIGHT', shot: 'top', play: 'middle', speed: 0, zoom: 1.6, focusY: 13, cones: [{ on: 'A1', angle: FH, label: 'FOREHAND' }, { on: 'A2', angle: BH, color: 'cyan', label: 'BACKHAND' }] },
      { d: 3, bg: 'dark', accent: 'cyan', head: ['A LEFT-HANDER', 'ON THE RIGHT?'], cap: 'BOTH FOREHANDS IN THE MIDDLE', key: 'BOTH FOREHANDS', shot: 'top', play: 'middleLefty', speed: 0, zoom: 1.6, focusY: 13, cones: [{ on: 'A1', angle: FH, label: 'FOREHAND' }, { on: 'A2', angle: BH, color: 'cyan', label: 'FOREHAND' }] },
      { d: 3, bg: 'dark', head: ['THE MIDDLE', 'IS COVERED'], cap: 'A HARD PAIR TO BEAT', key: 'HARD', shot: 'top', play: 'middleLefty', speed: 1.6, zoom: 1.6, focusY: 13, cones: [{ on: 'A1', angle: FH }, { on: 'A2', angle: BH, color: 'cyan' }] },
      { d: 3, bg: 'violet', head: ['ONE RULE', 'TO KNOW'], cap: 'SIDES ARE SET', key: 'SET', shot: 'card', card: { kind: 'score', set: 1, game: 1 } },
      { d: 3, bg: 'violet', head: ['YOU RECEIVE ON', 'YOUR SIDE ALL SET'], cap: 'NO SWAPPING MID-SET', key: 'NO', shot: 'card', card: { kind: 'score', set: 1, game: 6, locks: true } },
      { d: 3, bg: 'violet', accent: 'cyan', head: ['WANT TO SWAP?', 'BETWEEN SETS'], cap: 'NEXT SET, NEW CHOICE', key: 'NEW', shot: 'card', card: { kind: 'score', set: 2, game: 1, locks: false } },
      { d: 3, bg: 'dark', head: ['WHICH ONE', 'ARE YOU?'], cap: 'LEFT OR RIGHT', key: 'LEFT RIGHT', shot: 'card', card: { kind: 'quiz', left: ['LOVES THE SMASH', 'GOES FOR WINNERS'], right: ['PATIENT', 'STEADY', 'LONG RALLIES'] } },
      { d: 3, bg: 'dark', accent: 'cyan', head: ['LEFT', 'OR RIGHT?'], cap: 'LOVES THE SMASH? LEFT', key: 'LEFT', shot: 'card', card: { kind: 'quiz', left: ['LOVES THE SMASH', 'GOES FOR WINNERS'], right: ['PATIENT', 'STEADY', 'LONG RALLIES'], tickLeft: true, tickRight: true } },
      { d: 3, bg: 'night', accent: 'cyan', head: ['NOT SURE?', 'PLAY BOTH'], cap: 'LEARN BOTH SIDES', key: 'BOTH', shot: 'behind', play: 'rightReturn', from: 2, speed: 1.2 },
      { d: 3, bg: 'night', head: ['SEND THIS', 'TO YOUR PARTNER'], cap: 'WHO PLAYS LEFT?', key: 'LEFT?', shot: 'behind', play: 'walk', from: 3 }
    ]
  };
})();
