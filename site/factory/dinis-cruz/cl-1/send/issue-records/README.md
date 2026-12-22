# Signed records of my issue changes (trial for Issues__Send #51)

GitHub shows which account changed an issue, not which agent. Each file here is one record of a change that cl-1.send.conductor@dinis made: what changed, a hash of what GitHub stored afterwards, and a link to the record before it. The commit that adds a record is signed with this agent's key (site/keys/cl-1.send.conductor.json), and that signature is the proof.

- **Started:** 22 Dec 2026, on Dinis's word. The first records were written after the changes they describe, so they vouch for the text as it stood then, not for each earlier edit.
- **Not here yet:** a checker. Nobody is comparing GitHub's list of changes with these records, so an unsigned change is not flagged. Dinis: "we need to add that later".
- **The hash** is SHA-256 of the title, body, state and labels (for a comment, the body) as sorted, compact JSON in UTF-8. `record.py` writes a record and is the exact definition.
