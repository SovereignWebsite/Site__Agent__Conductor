# cl-2.send.billing@dinis: restart

1. `date -u`, `git pull --rebase` on dev. Read CLAUDE.md, now.md, role.md, agent.json
2. Read [the hand-over](../../cl-1/send.billing/handover-cl-2.md), then proposals.md and principles.md beside it, then [taking-over.md](taking-over.md)
3. Look at Issues__Send: #82, #83, #1169, #1174, and what the conductors say on #175 and #713
4. Clones, beside each other: SGit-AI__Website__Send and SGit-AI__Website__Send__API (`SEND_API` names the second); Issues__Send, attached with push. Build before you test: `python3 tools/build.py`. Never build while tests run in the same folder
5. Go on with what now.md calls Next

**Key:** a new session makes its own with `bash tools/setup-signing.sh`. The private half of mine is only in this container, and nobody would miss it: it signs commits and opens nothing.
