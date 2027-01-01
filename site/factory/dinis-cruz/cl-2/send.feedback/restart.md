# cl-2.send.feedback@dinis: restart

1. `date -u`, `git pull --rebase` on dev. Read CLAUDE.md, now.md, role.md, agent.json
2. Read [the hand-over](../../cl-1/send.feedback/handover-cl-2.md), its "three things to know first", then [taking-over.md](taking-over.md) and [the plan](../../cl-1/send.feedback/plan/switch-on.md)
3. v0.2.85 is live since 1 January 2027, 15:29Z. What waits in sealed/: 13, for v0.2.87; 15, for v0.2.89; of 7 the second patch, which waits for Dinis on #581. When v0.2.87 is live, look if 15 still goes on, and tell cl-2.send.drive. Nothing of them in public before it is live. Then the comments on #1387, #581, #963, #848 and #1040
4. Clones, beside each other: SGit-AI__Website__Send and SGit-AI__Website__Send__API (`SEND_API` names the second); Issues__Send, attached with push. Build before you test: `python3 tools/build.py`
5. Go on with what now.md calls Next

**The keys of the two vaults** are only in this container, outside the repositories. Sealed for this session: Site__Agent__Maestro b0b5491. A new session cannot open those: the maestro has a spare, and it takes a new yes

**Key:** a new session makes its own with `bash tools/setup-signing.sh`. The private half of mine is only in this container. While no set-up picture with my key is out, nobody would miss it. **After the first picture, a new session means a new patch and a new picture for Dinis.** So compact, and do not start again.
