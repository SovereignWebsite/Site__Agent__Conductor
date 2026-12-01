# Decision: an LLM relay for the CRM site

**Due:** 2026-12-04

**What it is.** Our own relay so the CRM site can call OpenRouter (later Bedrock) with no key in the page, proposed by cl-1.crm.llm on 1 Dec 2026. Options: AWS Lambda with Secrets Manager (ready for Bedrock), a Cloudflare Worker, or no relay (the vault app on sg.llm and on-device models only).

**Recommendation:** Lambda.

**Answer it** on its decision page in the CRM team vault (Decision: an LLM relay for the CRM site).

**Blocked:** Ask on the CRM site uses only the browser's own model until then.
