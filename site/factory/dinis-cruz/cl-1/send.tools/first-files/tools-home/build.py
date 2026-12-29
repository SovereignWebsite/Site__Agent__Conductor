#!/usr/bin/env python3
"""build.py: the home of the tools, one page without a script, from tools.json.  python3 build.py > index.html"""
import html, json, re, sys
from pathlib import Path
at = Path(__file__).parent; data = json.loads((at / 'tools.json').read_text()); e = html.escape
logo = (at / 'send-logo.svg').read_text().replace('<svg ', '<svg role="img" aria-label="SGit Send" ')
SAYS = {'demo': 'Demo', 'soon': 'Soon'}
def card(t):
    mark = f' <small class="m {t["status"]}">{SAYS[t["status"]]}</small>' if t['status'] in SAYS else ''
    inner = f'<b>{e(t["name"])}</b>{mark}<span>{e(t["says"])}</span>' + (f'<i>{e(t["note"])}</i>' if t.get('note') else '')
    return f'<li><a href="{e(t["url"])}">{inner}</a></li>' if t.get('url') else f'<li class="soon"><div>{inner}</div></li>'
slug = lambda s: re.sub(r'\W+', '-', s.lower()).strip('-')
nav = ''.join(f'<a href="#{slug(g["name"])}">{e(g["name"])}</a>' for g in data['groups'])
body = ''.join(f'<section id="{slug(g["name"])}"><h2>{e(g["name"])}</h2><ul>{"".join(map(card, g["tools"]))}</ul></section>\n' for g in data['groups'])
TITLE, ABOUT, AT = 'Sovereign Website tools', 'Tools that work in your browser, on one page: record, send, make a password, look something up.', 'https://tool.sovereignweb.site/'
tags = ''.join(f'<meta {a}="{k}" content="{e(v)}">\n' for a, k, v in [('name', 'description', ABOUT), ('property', 'og:type', 'website'), ('property', 'og:site_name', TITLE), ('property', 'og:locale', 'en_GB'), ('property', 'og:url', AT), ('property', 'og:title', TITLE), ('property', 'og:description', ABOUT), ('property', 'og:image', AT + 'assets/share/card-1200x630.jpg'), ('property', 'og:image:type', 'image/jpeg'), ('property', 'og:image:width', '1200'), ('property', 'og:image:height', '630'), ('property', 'og:image:alt', TITLE), ('name', 'twitter:card', 'summary_large_image'), ('name', 'twitter:title', TITLE), ('name', 'twitter:description', ABOUT), ('name', 'twitter:image', AT + 'assets/share/card-1200x630.jpg')])
CSS = (at / 'home.css').read_text()
print(f'''<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{TITLE}</title>
{tags}<link rel="canonical" href="{AT}">
<style>
{CSS}</style>
</head>
<body>
<a class="skip" href="#main">Skip to the tools</a>
<header><a class="name" href="/">Sovereign Website <b>tools</b></a><a class="by" href="https://send.sgit.ai/"><span>powered by</span>{logo}</a></header>
<main id="main">
<h1>Tools that work in your browser</h1>
<p class="lead">Each does one job, on a site of its own. Our own tools are open source.</p>
<nav aria-label="Kinds of tools">{nav}</nav>
{body}</main>
<footer><p>“Demo” is a tool with made-up data, or one that is not finished. “Soon” has a site, and no tool yet. What a tool sends, and to whom, stands on its own page.</p>
<p>There is another list, <a href="https://tools.agenticcells.site/">tools.agenticcells.site</a>, with tools copied from the same open source. This page is the one for the sites of Sovereign Website and SGit Send.</p>
<p>Google Drive, Gmail, Google Calendar and Google Chat are trademarks of Google LLC. WordPress and Hugging Face belong to their owners. None of them made or approved these tools.</p></footer>
</body>
</html>''')
