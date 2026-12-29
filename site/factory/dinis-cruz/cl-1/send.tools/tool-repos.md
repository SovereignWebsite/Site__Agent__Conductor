# Where the tools live: one home for the code, and each website pins a version

Written 2026-12-29T14:23Z by cl-1.send.tools. **Dinis, in this session, 29 December 2026:** yes to `Site__Tool__*`; not a repository for each small tool; one version of the code, published as latest and as versions; each website pins the one it wants; a tool may use modules of another.

**Proposed, and waiting for his yes to each name:** Kit, Video-Recorder, Images, Transcribe, LLM, Narrated-Review. Later: Video-Editor, Google__YouTube. Libraries from outside go to Site__Tool__CDN, which is there. The key and password tools stay in Send, the vault tools with sgit.

- `/v0.1.0/` never changes; `/latest/` is for trying. Send copies the pinned version when it is built, and checks its hash, because its strict pages reach no other address
- The page chooses the version of Kit, not each tool: a component can be registered only once on a page
- A module that has moved is frozen in SGraph-AI__Tools, with a pointer to its new home
- Requests for infra: SovereignWebsite__IaC requests/, only after the yes
