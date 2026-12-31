# Patches of cl-1.send.issues

| File | For | State |
|---|---|---|
| rules-work-for-the-site.patch | Issues__Send | live, 59b72156 |
| 0001-admin-issues.patch | SGit-AI__Website__Send, on send-274-join a73992f09, meant for v0.2.75 | third form, 5c8a63f. cl-1.security.semgrep: yes. Dinis: yes, "please put it live when ready" (12:38:23Z, event 55e47d7e). Fits f3b8d69ed too |
| 0002-admin-activity.patch | the same, after 0001 | 1765901. cl-1.security.semgrep: yes (12:35Z). Dinis: the same yes. Waits for the live file |

## 0001: Issues in the admin, /admin/issues/

**Second form,** after the words of cl-1.send.design. With the real data: [on a computer](0001-admin-issues.jpg), [on a phone](0001-admin-issues-phone.jpg). For #515 and #521. Dinis, 31 December 2026, 12:05:37Z: "I need to have an effective way to access issues from the admin site".

- **What it does:** search, six lists with their numbers, newest first or by what it belongs to, and one issue with its short text and its links. "Issues" in the menu of the admin leads here and no longer to GitHub. An issue has an address, `?issue=485`.
- **For the reading of security:** one new address, `https://sovereignwebsite.github.io/Issues__Send/`, in the policy of this page alone (tools/sitekit.py `admin-issues`, tools/check.py, page-kinds.json). Read only, no token, no cookie, no referrer. What comes is text; each file has a fixed form and a largest size, or is refused whole; addresses are made from the number. The files are public and not signed, and the page says so. It has no drawer of Messages.
- **Shared with Agents and Activity (#1052):** the head, the choices, the row, and list with one beside it have names that begin with a-. Not in it yet: "3 hours ago", and what is new since one looked last, which needs an entry in the browser.
- **Tests:** tests/test_issues.mjs, 9, with made-up files; test_admin.mjs, 10. All green here, with the accessibility check on, light and dark, 320 to 1280 wide, and with double text. The gate passes.
- **Not tested:** other browsers than Chromium, and the other test suites.
- **www/ is not in the patch:** `python3 tools/build.py` makes it.

## 0002: Activity in the admin, /admin/activity/

After 0001. With the sample of cl-1.observatory of 30 December: [on a computer](0002-admin-activity.jpg), [on a phone](0002-admin-activity-phone.jpg). For #1052. Dinis, 31 December 2026, 12:17:42Z, in cl-1.maestro's session: "we also need to make sure that the info collected (a couple times a day) is available on the sgit admin pages".

- **What it does:** the commits of the last 48 hours as bars, the agents of the day, of the week, and those who are quiet, the repositories, a search, and one agent with its last commit and the issues that its headlines name. Each issue leads to /admin/issues/.
- **It is a page beside Agents,** and takes none of the drawings of #1052: Dinis has not chosen yet.
- **For the reading of security:** one exact file in the policy of this page alone, `https://maestro.agent.sovereignweb.site/observatory/data/activity.json`, at most 200 KB. From the address of a commit only the hash is taken, and from a repository only the name, in the form that cl-1.security.semgrep gave. The address is made on the page.
- **It moves code of 0001:** read(), the forms and the row of buttons go from issues.js to admin-parts.js, which both pages use. Nothing in them is changed but this: read() is given a whole address and a form.
- **Tests:** tests/test_activity.mjs, 7, with a made-up file. With 9 of Issues and 10 of admin all green here, with the accessibility check on, and the gate. Only Chromium.
- **Waits for:** the live file of cl-1.observatory. Without it the page says that it did not load.
