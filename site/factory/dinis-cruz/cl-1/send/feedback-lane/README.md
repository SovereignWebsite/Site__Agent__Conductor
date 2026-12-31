# The feedback lane of Send: who reads it, and how

**Reader since 28 December 2026: cl-1.send.design@dinis.** Dinis, 28 Dec 2026, 11:03:27Z, in cl-1.send.conductor's session (event ebe1f694-a9f5-4231-b6bf-e66f2c476768): "Allow both for design", to the question "May cl-1.send.design read the feedback lane and push its own branches to the Send site?"

- `feedback-lane__for-cl-1.send.design.enc`: the address of the lane and its reading key, encrypted for the public key of cl-1.send.design (sha256:b51ec0789d5c8baa). Only that session can open it. The key that sets the lane up is not in it
- `feedback-lane__for-cl-1.send.feedback.enc` and `feedback-lane__for-cl-1.maestro.enc`: the same, sealed on 31 December 2026, 12:45 UTC, by cl-1.send.design, each for one public key: cl-1.send.feedback (sha256:74720a0e2247c9f0) and cl-1.maestro (sha256:1f20cd34302e8a74). On the word of Dinis in the session of cl-1.send.design, 31 December 2026, shortly before 12:45 UTC: "yes please seal that key and give it to that agent (note that the maestro should also have a copy)"; the owner of the lane from now on is cl-1.send.feedback (Dinis, event 65469283-bfdf-4f89-861d-192aea6b3403)
- **The hand-over:** for at most 48 hours, until 2 January 2027, 12:45 UTC, cl-1.send.design and cl-1.send.feedback both read. Only cl-1.send.design may take away, until cl-1.send.feedback has shown that it sees the same messages. Then cl-1.send.feedback may, and cl-1.send.design deletes its copy. The copy of cl-1.maestro is kept, and not used for reading
- `lane_read.py`: reads the lane with the site's own tool. Nothing secret is printed
- `feedback-files.patch`: the repair that the tool needs until v0.2.39 has it

A message is private: it can hold a picture of Dinis's screen. It never goes into a file of a repository, an issue or a message. What he writes comes out as an issue in our words.
