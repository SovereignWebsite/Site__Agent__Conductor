# cl-1.send.usage@dinis: restart

1. Read CLAUDE.md and START.md, then this area: agent.json, now.md (top), role.md, setup.json, and the start prompt named in setup.json.
2. Make a key: `bash tools/setup-signing.sh cl-1.send.usage@dinis <session-url>`. The outgoing generation publishes the new one in place and keeps its own under site/keys/retired/.
3. The session must run in the environment "SG-Send usage control". The control key is saved there as a network secret: the proxy adds it to requests to admin.send.sgraph.ai, and no session sees it. Check with get_environment that it is there; if not, use request_credential, never the chat.
4. Test with a call that only reads, and print totals only: GET /tokens/list-details holds access keys.
5. Clone, read only: the-cyber-boardroom/SGraph-AI__App__Send (sgraph_ai_app_send/lambda__admin/) and SovereignWebsite/Issues__Send.
6. Continue from now.md and waiting_on in agent.json.

Recycle at 600k tokens or when the work ends; the parent starts the successor. Never while Dinis works in the session.
