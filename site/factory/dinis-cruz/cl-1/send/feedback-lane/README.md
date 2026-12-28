# The feedback lane of Send: who reads it, and how

**Reader since 28 December 2026: cl-1.send.design@dinis.** Dinis, 28 Dec 2026, 11:03:27Z, in cl-1.send.conductor's session (event ebe1f694-a9f5-4231-b6bf-e66f2c476768): "Allow both for design", to the question "May cl-1.send.design read the feedback lane and push its own branches to the Send site?"

- `feedback-lane__for-cl-1.send.design.enc`: the address of the lane and its reading key, encrypted for the public key of cl-1.send.design (sha256:b51ec0789d5c8baa). Only that session can open it. The key that sets the lane up is not in it
- `lane_read.py`: reads the lane with the site's own tool. Nothing secret is printed
- `feedback-files.patch`: the repair that the tool needs until v0.2.39 has it

A message is private: it can hold a picture of Dinis's screen. It never goes into a file of a repository, an issue or a message. What he writes comes out as an issue in our words.
