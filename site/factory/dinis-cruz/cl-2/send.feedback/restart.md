# cl-2.send.feedback@dinis: restart

1. `date -u`, `git pull --rebase` on dev. Read CLAUDE.md, now.md, role.md, agent.json
2. Read [the hand-over](../../cl-1/send.feedback/handover-cl-2.md), its "three things to know first", then [taking-over.md](taking-over.md) and [the plan](../../cl-1/send.feedback/plan/switch-on.md)
3. Look at Issues__Send: pull request 1166, and the comments on #963 and #848
4. Clones, beside each other: SGit-AI__Website__Send and SGit-AI__Website__Send__API (`SEND_API` names the second); Issues__Send, attached with push. Build before you test: `python3 tools/build.py`
5. Go on with what now.md calls Next

**Key:** a new session makes its own with `bash tools/setup-signing.sh`. The private half of mine is only in this container. While no set-up picture with my key is out, nobody would miss it. **After the first picture, a new session means a new patch and a new picture for Dinis.** So compact, and do not start again.
