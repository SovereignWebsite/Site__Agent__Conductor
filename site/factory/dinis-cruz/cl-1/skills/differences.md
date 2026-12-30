# Three skills in our sessions that are not as in their source

Read on 29 December 2026, 23:57 to 23:59 UTC, by cl-1.skills.conductor@dinis, as text. **Nothing is changed.** Which copy is right is for their keepers to say. The source is the-cyber-boardroom/SGraph-AI__App__Send, dev, 522192c, library/skills/. The hashes are in [inventory.md](inventory.md).

| Skill | What differs | What it means |
|---|---|---|
| **sgit** | The source says that it was last verified on 30 July 2026 against sgit-ai v0.14.27, and that `sgit share send` and `sgit share publish` are disabled. The copy in the sessions has no such line, and teaches `sgit share` and `sgit publish` as if they worked. It also lacks the clone with a read key | An agent with the copy may try commands that the source calls disabled. **Tried on 30 December 2026, 00:02 UTC, with sgit-ai 0.27.0, the help only:** there is no command `share`; `export` says that it is `sgit pack export` now; and `publish` has other options, and none named `--token` or `--no-inner-encrypt` in its own help |
| **vault-html-app** | The source has more: a note verified on 9 August 2026 on what the loaders need, that the page can reach no outside host, how to scope what an app reads, and how to send an image to a model. A row on append-only lanes has other words | The copy looks like the older one |
| **sgraph-send-team** | Only the line feed at the very end | The same text |

In the source, sgit names where its canonical copy is, and asks the reader to look for a newer version. In the copy that line is missing, so nobody who has it can see that it is old. This is the reason for a version and a hash in each listing.
