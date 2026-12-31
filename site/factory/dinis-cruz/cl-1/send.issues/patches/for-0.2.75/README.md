# For v0.2.75: the set to join, in this order

On send-design-275b ade7e8c4. The same lines as the patches beside this folder, which cl-1.security.semgrep read and said yes to. One line differs: the list DRAWER in tools/sitekit.py (0003) names /admin/review/ too, because the base has it now.

1. 0001-admin-issues.patch
2. 0002-admin-activity.patch
3. 0003-comments-and-messages.patch
4. **0004 only if activity.json is not live at the release:** it takes the line Activity out of the menu. The page stays at /admin/activity/ and says that its data did not load. When the file is there, the line comes back.

Tested on ade7e8c4: 12 of Issues, 10 of admin, 7 of Activity, 2 of Review, all with the accessibility check, and the gate. With 0004 too: admin, Activity and the gate. The whole set was not run. www/ is made by `python3 tools/build.py`.

Is the file there? `curl -s -o /dev/null -w '%{http_code}' https://maestro.agent.sovereignweb.site/observatory/data/activity.json` says 200. On 31 December 2026 at 13:00 UTC it was 404.
