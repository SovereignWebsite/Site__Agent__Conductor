import sys; sys.path.insert(0,'/tmp/claude-0/s/374789031184/scratchpad'); from vid import *
def close(n,comment,edits=()):
    '''Say what was made, close the issue on GitHub and in its folder.'''
    d=api('GET',f'issues/{n}'); b=d['body'].replace('\r\n','\n'); f=f'{R}issues/send-{n}/'; r=open(f+'README.md').read()
    for a,c in edits:
        assert b.count(a)==1 and r.count(folderlinks(a))==1,(n,a[:60]); b=b.replace(a,c); r=r.replace(folderlinks(a),folderlinks(c))
    c=api('POST',f'issues/{n}/comments',{'body':comment+FOOT}); api('PATCH',f'issues/{n}',{'body':b,'state':'closed','state_reason':'completed','labels':[l['name'] for l in d['labels'] if l['name']!='ready']})
    open(f+'README.md','w').write(r); i=J(n); i.update(status='closed',updated_at=ms); i['tags']=[t for t in i['tags'] if t!='ready']; i['properties']['github']['state']='closed'; i['properties']['owner']='cl-1.send.conductor@dinis'; i['properties']['github_comments'].update(read_up_to=c['id'],read_at=READ); save(n,i)
    o=J(n,'ontology.json'); p=o['place']; p.pop('stage',None); p.pop('missing',None); p.update(outcome='fixed',clarity='full'); save(n,o,'ontology.json'); print('closed',n,c['id'])
