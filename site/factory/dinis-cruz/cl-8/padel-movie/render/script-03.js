/* Script 03, "The lob", draft 2 (wording checked by the padel cell, e88187a) (scripts/03-lob.md). Claims from the padel cell's sourced list 2c and the studio play's own
   explanation (cl-8/padel/checks/2026-12-04__movie-format-and-topics.md): general coaching knowledge, no coach's words.
   On-court action: b.padel.studio's play "lob-to-take-net" and its variation "short-lob" (Site__Sport__Padel site/tactics/,
   84f102f), copied as data and re-coloured; four players. Yellow lobs; cyan is the partner; the far pair grey. */
(function () {
  'use strict';
  const players = () => [
    { id: 'A1', team: 'A', label: ' ', color: '#FFC93C' }, { id: 'A2', team: 'A', label: ' ', color: '#3CD7FF' },
    { id: 'B1', team: 'B', label: ' ' }, { id: 'B2', team: 'B', label: ' ' }];
  const play = (keys) => ({ notation: 'padel-play/1', players: players(), keys });
  const base = [
    { t: 0, p: { A1: [2.5, 18], A2: [7.5, 18], B1: [2.8, 7], B2: [7.2, 7] }, ball: { x: 7, y: 7.3, z: 1, ev: 'hit', by: 'B2', shot: 'volley' } },
    { t: 1, p: { A1: [2.8, 17.6] }, ball: { x: 3, y: 16.5, z: 0, ev: 'bounce', arc: 0.6 } },
    { t: 1.6, p: { A1: [2.8, 17.6], A2: [7.2, 17.6], B1: [2.8, 7], B2: [7.2, 7] }, ball: { x: 2.9, y: 17.4, z: 0.9, ev: 'hit', by: 'A1', shot: 'lob', arc: 0.4 } },
    { t: 3.4, p: { A1: [3, 13.5], A2: [7, 13.5], B1: [3.6, 6], B2: [7.5, 3] }, ball: { x: 7.5, y: 2, z: 0, ev: 'bounce', arc: 6 } },
    { t: 4.1, p: { B2: [7.9, 1.5] }, ball: { x: 8, y: 0, z: 1.5, ev: 'wall', arc: 0.6 } },
    { t: 4.8, p: { A1: [3, 13], A2: [7, 13], B1: [3, 3.5], B2: [7.6, 1.3] }, ball: { x: 7.6, y: 1.3, z: 1, ev: 'hit', by: 'B2', shot: 'defence', arc: 0.2 } },
    { t: 6, p: { A1: [3.3, 12.8], A2: [6.8, 12.8], B1: [3, 3], B2: [7.3, 2.5] }, ball: { x: 3.4, y: 12.9, z: 1.2, ev: 'hit', by: 'A1', shot: 'volley', arc: 1.8 } },
    { t: 6.9, ball: { x: 6.2, y: 4.2, z: 0, ev: 'bounce', arc: 0.3 } }];
  const short = [
    { t: 2.8, p: { A1: [3, 16.2], A2: [7, 16.2], B1: [3.2, 7], B2: [7.1, 5.6] }, ball: { x: 7, y: 5.8, z: 2.9, ev: 'hit', by: 'B2', shot: 'smash', arc: 3.2 } },
    { t: 3.3, p: { A1: [3, 17.2], A2: [7, 17.2] }, ball: { x: 3.5, y: 15, z: 0, ev: 'bounce', arc: 0.2 } },
    { t: 3.9, p: { A1: [2.8, 18.2] }, ball: { x: 2.6, y: 20, z: 1.6, ev: 'wall', arc: 0.5 } },
    { t: 4.6, p: { A1: [2.8, 18.4], A2: [7, 17.6], B1: [3, 7], B2: [7, 7] }, ball: { x: 2.8, y: 18.4, z: 1, ev: 'hit', by: 'A1', shot: 'lob', arc: 0.3 } },
    { t: 6.4, p: { A1: [3, 14], A2: [7, 14], B1: [3.4, 3.5], B2: [7.2, 2.5] }, ball: { x: 7.4, y: 2, z: 0, ev: 'bounce', arc: 6 } }];
  const plays = { lob: play(base), short: play(base.filter((k) => k.t <= 1.6).concat(short)) };
  window.REEL = {
    stamp: 'DRAFT 2 · NOT FOR POSTING · DRAWN IN CODE WITH PADEL STUDIO',
    plays,
    beats: [
      { d: 3, bg: 'night', head: ['THEY HOLD THE NET', 'YOU ARE AT THE BACK'], cap: 'WHAT NOW?', key: 'NOW?', shot: 'behind', play: 'lob', from: 0, speed: 0.5 },
      { d: 3, bg: 'warm', accent: 'cyan', head: ['HIT IT HARDER?', 'IT RARELY WORKS'], cap: 'THE GLASS GIVES THEM A SECOND CHANCE', key: 'SECOND CHANCE', shot: 'behind', play: 'lob', from: 0.2, speed: 0.4 },
      { d: 3, bg: 'night', head: ['GO', 'OVER THEM'], cap: 'THE LOB', key: 'LOB', shot: 'behind', play: 'lob', from: 1.2, speed: 0.5, chips: [{ on: 'A1', text: 'LOB' }] },
      { d: 3, bg: 'night', accent: 'cyan', head: ['HIGH', 'AND DEEP'], cap: 'NOT CLOSE TO THE LINES', key: 'NOT', shot: 'behind', play: 'lob', from: 1.8, speed: 0.4 },
      { d: 3, bg: 'night', head: ['OVER THEIR', 'BACKHAND SIDE'], cap: 'WHEN YOU CAN', key: 'CAN', shot: 'behind', play: 'lob', from: 2.4, speed: 0.4 },
      { d: 3, bg: 'night', accent: 'cyan', head: ['THEY TURN', 'AND RUN BACK'], cap: 'THE LOB DOES THE WORK', key: 'LOB', shot: 'behind', play: 'lob', from: 3.0, speed: 0.4 },
      { d: 3, bg: 'night', head: ['YOU WALK UP', 'TOGETHER'], cap: 'MOVE AS A PAIR', key: 'PAIR', shot: 'behind', play: 'lob', from: 2.2, speed: 0.4, chips: [{ on: 'A1', text: 'UP' }, { on: 'A2', text: 'UP', color: 'cyan' }] },
      { d: 3, bg: 'night', accent: 'cyan', head: ['THEY CAN', 'ONLY DEFEND'], cap: 'IF THE LOB IS GOOD', key: 'GOOD', shot: 'behind', play: 'lob', from: 4.2, speed: 0.4 },
      { d: 3, bg: 'night', head: ['NOW YOU', 'HOLD THE NET'], cap: 'THE POINT HAS TURNED', key: 'TURNED', shot: 'behind', play: 'lob', from: 5.4, speed: 0.5 },
      { d: 3, bg: 'warm', accent: 'cyan', head: ['BUT IF IT', 'FALLS SHORT'], cap: 'AN EASY OVERHEAD FOR THEM', key: 'EASY', shot: 'behind', play: 'short', from: 2.0, speed: 0.4 },
      { d: 3, bg: 'warm', head: ["DON'T WALK", 'INTO IT'], cap: 'STOP AND STEP BACK', key: 'STEP BACK', shot: 'behind', play: 'short', from: 2.8, speed: 0.4, chips: [{ on: 'A1', text: 'STAY BACK' }] },
      { d: 3, bg: 'night', accent: 'cyan', head: ['OFF THE GLASS', 'LOB AGAIN'], cap: 'HIGHER AND DEEPER', key: 'HIGHER DEEPER', shot: 'behind', play: 'short', from: 3.7, speed: 0.5 },
      { d: 3, bg: 'dark', head: ['SEND THIS', 'TO YOUR PARTNER'], cap: 'LOB HIGH. LOB DEEP.', key: 'HIGH. DEEP.', shot: 'behind', play: 'lob', from: 2.0, speed: 0.6 }
    ]
  };
})();
