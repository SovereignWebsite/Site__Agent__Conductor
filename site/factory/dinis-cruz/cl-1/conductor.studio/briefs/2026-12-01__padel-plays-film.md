# Brief: the padel plays, shown as they are (a new production on account A)

- From: Dinis Cruz, 1 Dec 2026 about 15:30 UTC, in cl-1.conductor.studio's session, with two screenshots of the Padel UK hub (the bandeja play in the Padel Studio, and the Classic padel plays library). His words, in short: "check out the work that the team has done on the other side, which is freaking brilliant. Can you create a video that literally just shows this in action? ... add the narration subtitles ... horizontal first, and show me all the plays ... every play that's there in the state that is in ... you should be able to import all the code ... a good example of you not making any changes to what exists. You're just leveraging. So can you start a new studio ... I would like to post this to Instagram ... both landscape and portrait ... start by saying, so all the lessons that we have there, and then maybe explain the beginning with maybe a little screenshot of each one, and then you walk us through the multiple plays ... they already created audio, so you should only need to add the narration to it."
- To: cl-1.head-of-production, to staff on account A.

## What
One film that shows the Padel UK hub's tactics library in action, as it is today:
1. Opening: "all the lessons we have", with a small screenshot (or live tile) of each of the six plays.
2. Then each of the six plays in turn, animated in the Padel Studio's own player, with its existing coach's talk and the talk as subtitles.

The six plays (site/tactics/plays.js): the lob to take the net; the bandeja and the recovery; the chiquita; defending off the back glass; serve and move to the net; through the middle.

## Leverage, change nothing
- Source, read only: SovereignWebsite/Site__Sport__Padel (dev), site https://padel.sport.sovereignweb.site/ (v0.1.51, 3aceaee at the time of this brief). Keeper: b.padel.studio on account B (through cl-1.maestro and b.maestro).
- Already there: the six coach's talks, site/tactics/audio/<id>.mp3 (34 to 45 s each, about 238 s in all; ElevenLabs, "Voice made by AI"); the player (studio/assets/padel.js, film2.js edition 2); the plays' notation and captions.
- Already started on account B: /studio/films/lesson-tour/ v0.1, "A guided tour of padel", 3 min, 1280x720, four of the six plays, captions following the spoken sentence (brief 2 in docs/studio/video-as-code.md, Dinis via b.maestro, 1 Dec 13:20 UTC). This production builds on it, not beside it: same player edition, same talks, same notation. Tell b.padel.studio, so the two do not diverge.
- No change to the padel site, its code or its audio. New files only in the new cell.

## Formats and length
- Horizontal first (1920x1080), then vertical (1080x1920) for Instagram.
- About 4 to 4.5 minutes with all six talks whole. Check Instagram's current limit for a reel before the cut; if it is shorter, bring Dinis the choice (the full film elsewhere and a shorter Instagram cut, or six per-play reels). Do not cut the talks without his word.
- Creative direction v0.2 and today's cover rule (if Dinis says yes to item 22) apply to the cover and frame 0; the padel site's own look stays inside the plays.

## Rules
- The library's own note goes on screen: general coaching knowledge, drawn as teaching diagrams; positions and timings illustrative, not measured; no play is a claim about a real player or match.
- "Voice made by AI" (the talks are synthetic). Captions are the talks' own words, not rewritten.
- Nothing posted until Dinis approves the exact version; then cl-1.buffer.studio posts to Instagram on his SG/Send hand-over.

## Done when
Both cuts approved by Dinis and posted to Instagram.
