/* Script 02, "The bandeja", draft 2 (wording checked by the padel cell, 71fd5b9) (scripts/02-bandeja.md). Every claim is one the padel cell found sourced in the hub
   (cl-8/padel/checks/2026-12-04__movie-format-and-topics.md, section 2b): general coaching knowledge, no coach's words.
   On-court action: b.padel.studio's own play "bandeja-and-recovery" and its variation "flat-smash"
   (Site__Sport__Padel site/tactics/plays.js and variations.js, 84f102f), copied as data and re-coloured; four players. */
(function () {
  'use strict';
  const players = () => [
    { id: 'A1', team: 'A', label: ' ', color: '#FFC93C' }, { id: 'A2', team: 'A', label: ' ', color: '#3CD7FF' },
    { id: 'B1', team: 'B', label: ' ' }, { id: 'B2', team: 'B', label: ' ' }];
  const play = (keys) => ({ notation: 'padel-play/1', players: players(), keys });
  const base = [
    { t: 0, p: { A1: [2.8, 13], A2: [7.2, 13], B1: [2.5, 2.2], B2: [7.5, 2.2] }, ball: { x: 2.6, y: 2.2, z: 0.8, ev: 'hit', by: 'B1', shot: 'lob' } },
    { t: 1.6, p: { A1: [3.1, 15.6], A2: [7, 14] } },
    { t: 1.8, p: { B1: [2.8, 2.5] }, ball: { x: 3, y: 15.3, z: 2.7, ev: 'hit', by: 'A1', shot: 'bandeja', arc: 4.5 } },
    { t: 3, p: { A1: [2.9, 13.2], A2: [7, 13], B2: [8, 1.5] }, ball: { x: 8.4, y: 3, z: 0, ev: 'bounce', arc: 0.7 } },
    { t: 3.4, p: { B2: [8.2, 1.3] }, ball: { x: 8.7, y: 0, z: 0.7, ev: 'wall', arc: 0.15 } },
    { t: 4, p: { A1: [2.9, 13], A2: [7.1, 13], B1: [3, 3], B2: [8.1, 1.2] }, ball: { x: 8.1, y: 1.1, z: 0.8, ev: 'hit', by: 'B2', shot: 'defence', arc: 0.15 } },
    { t: 5.2, p: { A2: [6.6, 12.9] }, ball: { x: 6.4, y: 13, z: 1.1, ev: 'hit', by: 'A2', shot: 'volley', arc: 1.6 } },
    { t: 6, ball: { x: 2.4, y: 4.6, z: 0, ev: 'bounce', arc: 0.3 } }];
  const flat = [
    { t: 1.8, p: { B1: [2.8, 2.5] }, ball: { x: 3, y: 15.3, z: 2.8, ev: 'hit', by: 'A1', shot: 'smash', arc: 4.5 } },
    { t: 2.3, p: { A1: [3.1, 15.3] }, ball: { x: 4.5, y: 4, z: 0, ev: 'bounce', arc: 0.3 } },
    { t: 2.7, p: { B2: [5.6, 2.2] }, ball: { x: 5, y: 0, z: 2.6, ev: 'wall', arc: 1.2 } },
    { t: 3.5, p: { A1: [3, 14.6], A2: [7, 13.5], B1: [2.8, 2.6], B2: [5.4, 2.9] }, ball: { x: 5.4, y: 2.8, z: 1.3, ev: 'hit', by: 'B2', shot: 'lob', arc: 0.4 } },
    { t: 5.3, p: { A1: [3.2, 17.5], A2: [6.8, 16.5], B1: [3, 5], B2: [7, 5] }, ball: { x: 3, y: 19, z: 0, ev: 'bounce', arc: 6 } }];
  const plays = { bandeja: play(base), flat: play(base.filter((k) => k.t < 1.6).concat(flat)) };
  const rule = (n) => ({ kind: 'rule', rows: [{ l: 'SHORT, EASY', r: 'SMASH', color: 'cyan' }, { l: 'FROM DEEP', r: 'BANDEJA' }].slice(0, n) });
  window.REEL = {
    stamp: 'DRAFT 2 · NOT FOR POSTING · DRAWN IN CODE WITH PADEL STUDIO',
    plays,
    beats: [
      { d: 3, bg: 'night', head: ['THEY LOB YOU', 'NOW WHAT?'], cap: 'YOU HOLD THE NET', key: 'NET', shot: 'behind', play: 'bandeja', from: 0, speed: 0.6 },
      { d: 3, bg: 'warm', accent: 'cyan', head: ['SMASH IT', 'AS HARD AS YOU CAN?'], cap: 'THE FLAT SMASH', key: 'FLAT', shot: 'behind', play: 'flat', from: 0.9, speed: 0.6, chips: [{ on: 'A1', text: 'FLAT SMASH', color: 'cyan' }] },
      { d: 3, bg: 'warm', head: ['IT OFTEN BOUNCES HIGH', 'OFF THE GLASS'], cap: 'AND COMES BACK', key: 'BACK', shot: 'behind', play: 'flat', from: 2.1, speed: 0.6 },
      { d: 3, bg: 'warm', head: ['THEY LOB AGAIN', 'YOU ARE PUSHED BACK'], cap: 'YOU LOSE THE NET', key: 'LOSE', shot: 'behind', play: 'flat', from: 3.3, speed: 0.7 },
      { d: 3, bg: 'night', head: ['MEET THE', 'BANDEJA'], cap: 'A CONTROLLED OVERHEAD', key: 'CONTROLLED', shot: 'behind', play: 'bandeja', from: 0.9, speed: 0.6, chips: [{ on: 'A1', text: 'BANDEJA' }] },
      { d: 3, bg: 'night', accent: 'cyan', head: ['NOT A WINNER', 'IT KEEPS THE NET'], cap: 'IT BUYS YOU TIME', key: 'TIME', shot: 'behind', play: 'bandeja', from: 1.8, speed: 0.5 },
      { d: 3, bg: 'night', head: ['TURN', 'SIDEWAYS'], cap: 'SIDEWAYS PREPARATION', key: 'SIDEWAYS', shot: 'behind', play: 'bandeja', from: 1.1, speed: 0.25, chips: [{ on: 'A1', text: 'SIDE-ON' }] },
      { d: 3, bg: 'night', accent: 'cyan', head: ['SHOULDER TO', 'HEAD HEIGHT'], cap: 'WITH SLICE', key: 'SLICE', shot: 'behind', play: 'bandeja', from: 1.55, speed: 0.15, chips: [{ on: 'A1', text: 'SLICE', color: 'cyan' }] },
      { d: 3, bg: 'night', head: ['CALM CONTACT', 'DEEP AND LOW'], cap: 'STAY CALM', key: 'CALM', shot: 'behind', play: 'bandeja', from: 1.7, speed: 0.5 },
      { d: 3, bg: 'night', accent: 'cyan', head: ['LOW OFF', 'THE GLASS'], cap: 'HARD FOR THEM TO ATTACK', key: 'ATTACK', shot: 'behind', play: 'bandeja', from: 2.6, speed: 0.6 },
      { d: 3, bg: 'night', head: ['THEN STRAIGHT', 'BACK TO THE NET'], cap: 'BALANCED RECOVERY', key: 'RECOVERY', shot: 'behind', play: 'bandeja', from: 3.2, speed: 0.8, chips: [{ on: 'A1', text: 'RECOVER' }] },
      { d: 3, bg: 'violet', accent: 'cyan', head: ['SO WHEN', 'DO YOU SMASH?'], cap: 'SHORT, EASY LOB: SMASH IT', key: 'SMASH', shot: 'card', card: rule(1) },
      { d: 3, bg: 'violet', head: ['FROM DEEP?', 'BANDEJA'], cap: 'FROM DEEP: BANDEJA', key: 'BANDEJA', shot: 'card', card: Object.assign(rule(2), { gap: -1 }) },
      { d: 3, bg: 'dark', head: ['SEND THIS', 'TO YOUR PARTNER'], cap: 'THE ONE WHO SMASHES EVERYTHING', key: 'EVERYTHING', shot: 'behind', play: 'bandeja', from: 4.6, speed: 0.6 }
    ]
  };
})();
