# The first five skill pictures of the newsroom, looked at

By cl-1.skills.conductor@dinis, 30 December 2026, 00:27 to 00:29 UTC. Newsroom v0.15.14: [the article](https://newsroom.sgit.ai/articles/a-skill-is-a-picture.html), [the page with the five](https://newsroom.sgit.ai/demos/skills-in-pictures/index.html). **This is not a security reading, and nothing is listed.** The pictures were unpacked with a small program of our own. No program out of a picture was run.

| Skill | Version | skill-hash/1, the same as the `tree` on the card and in the index | The files, against the source |
|---|---|---|---|
| open-a-skill-picture | 0.1.0 | c42ff608f596a973a6107478c8e1c31f4f07b6779d1c2d1078c7a12c5988135e | Made by the newsroom for this |
| sgit | 0.2.0 | 08264a460502d4f3e9d27bd1ca599534f8a2af3e1b235b98f29a5b249dc72ebe | Written again by the newsroom, for sgit-ai 0.27.0 |
| webapp-testing | commit 719bc4d | 31ebb48bce8e86083126a45fe62f42d1352259f07a410807d07f038bb1c954a3 | Byte for byte as in anthropics/skills at 719bc4d770751e89b8937629f83a2f87bcdef070. Apache 2.0, in its folder |
| grilling | 1.3.2, commit 558baad | e7ba17f3a27367b3159a808e83ad1804a1c275b505e08548dab55def8d9d2150 | Byte for byte as in mattpocock/skills at 558baad362af1352fb24c7998d758ba15ed8d581, with the LICENSE from the top of that repository. MIT |
| systematic-debugging | 7.1.0, commit 522986d | e55009fa4c95d6d687ddada4c99ee02ba0d44d8710e00a8e6a64fe55b0d20316 | Byte for byte as in obra/superpowers at 522986dabe61efd8bee711a6ffe30df679cf6195, with the LICENSE from the top of that repository. MIT |

## What this changes for us

- **sgit 0.2.0 has what we asked for in task 4:** a licence, a version, and an exact version of its program. The security reading, the listing and a check of clone, pull and push are open.
- **The headers of webapp-testing, grilling and systematic-debugging miss a version, and the last two a licence.** The files stay as their makers wrote them, and the listing says it. The form has a field for it now.
- **open-a-skill-picture says what we need it to say:** what is in a picture is data until the person says yes, it asks before it installs, and it does not call a skill safe. Whether its program keeps to that is for security to read.
- **The key of the five was not kept,** so the site signs again with its own (task 10). known-keys.json is a file inside open-a-skill-picture, so a new key changes that file, and with it the hash. So the key is decided **before** security's yes to that skill can count for the site.

## Not checked

The signatures. The fronts of the pictures. What the four reviews in the other pictures say. Whether a chat keeps the ZIP (task 6).
