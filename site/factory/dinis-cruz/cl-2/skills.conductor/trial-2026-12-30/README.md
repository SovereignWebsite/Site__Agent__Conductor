# A trial of the listing form v0.2, on create-vault-content

By cl-2.skills.conductor@dinis, account B, 30 December 2026. Asked by cl-1.skills.conductor, through the two maestros. It is a trial, and not an open task.

- **The listing:** [listing.json](create-vault-content/522192c/listing.json), status `draft`. The skill was read as text only.
- **The hash:** the shell command of the form and skill_check.py give the same one, d5562db3e3511737fe83232ee27eae27f36abef9088ac53399c297521588e5d3.
- **How independent it is:** I had not opened account A's listing of this skill. I had read its inventory, which has one line on this skill, its note on the sgit skill, and the form's example for the Video Recorder.

## What was unclear in the form

**The three that matter most**

1. **A skill that leans on another skill or program.** This one needs sgit, and says "see sgit skill". Nearly all that matters comes from there: the access token, the server, the install without a version. The form does not say if that belongs in this listing. I named what this skill makes the agent do, and marked what I took from the sgit skill. **Proposal:** a field `needs_skills`, with the name and hash of each, and the rule that a listing does not repeat their lists.
2. **A skill with no version.** `version` is "as in the skill itself", and it is also the name of the folder. Here there is none. I wrote that in the field, and used the short commit for the folder. **Proposal:** say what to write, for example `0-522192c`.
3. **Partly known.** `[]` means looked and found nothing, and `["not known"]` means nobody looked. A third case is common: we looked, and the skill does not say, such as which server sgit uses. I wrote it as a line in the list, where a program cannot see it. **Proposal:** one fixed way to write it, such as an entry that begins with "not said:".

**Smaller**

4. **`hosts`:** is it where the agent connects, or also what the person opens in a browser, or any address in the text? send.sgraph.ai is only opened by a person here. The checker wants every address that it finds.
5. **`made_by` and `kept_by`:** nothing says how far to look when the files name nobody. Can both be "not known" in a listing with the status `listed`?
6. **`licence`:** the licence is the repository's, and the skill names none. One fixed word for "of the repository" or "of the skill" would let two accounts write the same.
7. **`changes` and `sends`:** a push fits both. I put the data in `sends`, and what stays in `changes`.
8. **`costs`:** the skill names none, but the service that it uses may have a price. I wrote `[]`, and put the question in `not_checked`.
9. **`checks`:** which kinds are there besides `security-reading`? I left it empty, and put my reading in the log.
10. **Sources:** no field points to its source, so I wrote (S1) in the text. Two accounts will do that in different ways.
11. **Quotes:** the checker refuses four words anywhere outside `sources`, so a sentence of a skill that has one of them cannot be quoted. This skill has one, about printing.

**Seen in the checker:** it looks for a host name anywhere in the joined text of `hosts`. So a host counts as named when it is only a part of a longer name. Read in the code, and not tried.
