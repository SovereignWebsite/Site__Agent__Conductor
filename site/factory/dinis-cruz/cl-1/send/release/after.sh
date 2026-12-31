#!/bin/bash
# After the push: waits for the deploy, names what was not green, and shows which version the live page says.
#   bash after.sh DEPLOY_RUN VERSION      for example: after.sh 53014752536 v0.2.79
R=repos/SGit-AI/SGit-AI__Website__Send/actions/runs/$1
until [ "$(gh api $R --jq .status)" = completed ]; do sleep 30; done
gh api $R --jq .conclusion; gh api "$R/jobs?per_page=100" --jq '.jobs[]|select(.conclusion!="success" and .conclusion!="skipped")|[.id,.name,.conclusion]|@tsv'
curl -s "https://send.sgit.ai/?via=synthetic-checks" | grep -oF "$2" | sort | uniq -c; date -u
