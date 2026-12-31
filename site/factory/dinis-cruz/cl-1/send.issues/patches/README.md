# Patches of cl-1.send.issues

| File | For | State |
|---|---|---|
| rules-work-for-the-site.patch | Issues__Send | live, 59b72156 |
| 0001-admin-issues.patch | SGit-AI__Website__Send, on send-274-join a73992f09, meant for v0.2.75 | third form. cl-1.security.semgrep said yes to the first (53fa721) and is asked to read what changed; waits for that and for the yes of Dinis |

## 0001: Issues in the admin, /admin/issues/

**Second form,** after the words of cl-1.send.design. With the real data: [on a computer](0001-admin-issues.jpg), [on a phone](0001-admin-issues-phone.jpg). For #515 and #521. Dinis, 31 December 2026, 12:05:37Z: "I need to have an effective way to access issues from the admin site".

- **What it does:** search, six lists with their numbers, newest first or by what it belongs to, and one issue with its short text and its links. "Issues" in the menu of the admin leads here and no longer to GitHub. An issue has an address, `?issue=485`.
- **For the reading of security:** one new address, `https://sovereignwebsite.github.io/Issues__Send/`, in the policy of this page alone (tools/sitekit.py `admin-issues`, tools/check.py, page-kinds.json). Read only, no token, no cookie, no referrer. What comes is text; each file has a fixed form and a largest size, or is refused whole; addresses are made from the number. The files are public and not signed, and the page says so. It has no drawer of Messages.
- **Shared with Agents and Activity (#1052):** the head, the choices, the row, and list with one beside it have names that begin with a-. Not in it yet: "3 hours ago", and what is new since one looked last, which needs an entry in the browser.
- **Tests:** tests/test_issues.mjs, 9, with made-up files; test_admin.mjs, 10. All green here, with the accessibility check on, light and dark, 320 to 1280 wide, and with double text. The gate passes.
- **Not tested:** other browsers than Chromium, and the other test suites.
- **www/ is not in the patch:** `python3 tools/build.py` makes it.
