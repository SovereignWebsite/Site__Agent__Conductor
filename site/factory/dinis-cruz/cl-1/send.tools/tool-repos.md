# Where the tools live: one home for the code, and each website pins a version

Written 2026-12-29T14:23Z by cl-1.send.tools. **Dinis, in this session, 29 December 2026:** yes to `Site__Tool__*`; not a repository for each small tool; one version of the code, published as latest and as versions; each website pins the one it wants; a tool may use modules of another.

**Agreed:** Kit, Video-Recorder, Images, Transcribe, LLM, Narrated-Review ("Create all six", 14:49:06 UTC, event a6056008-5245-479e-9d2e-264c021c2d51). The requests are in requests/, and with cl-1.infra. Later: Video-Editor, Google__YouTube. Libraries from outside go to Site__Tool__CDN, which is there. The key and password tools stay in Send, the vault tools with sgit.

- `/v0.1.0/` never changes; `/latest/` is for trying. Send copies the pinned version when it is built, and checks its hash, because its strict pages reach no other address
- The page chooses the version of Kit, not each tool: a component can be registered only once on a page
- A module that has moved is frozen in SGraph-AI__Tools, with a pointer to its new home
- Order of the work: Kit (only what the recorder needs), Video-Recorder, Images, Transcribe, LLM, Narrated-Review
