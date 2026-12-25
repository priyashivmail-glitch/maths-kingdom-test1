import os
import sys
import pathlib
TEST=bool(os.environ.get('TEST')) or '--test' in sys.argv
src=pathlib.Path(__file__).parent
js='{\n'+'\n'.join((src/f).read_text(encoding='utf-8') for f in ['features.js','content.js','content2.js','i18n.js','i18n2.js','engine.js','engine2.js','family.js','tutors.js','tutor2.js','ui.js','parent.js','lessons.js','classroom.js','views2.js','kidplus.js','parent2.js','teacher.js','main.js','actions2.js','actions3.js','boot.js'])+("\nwindow.__t={get S(){return S},get Q(){return Q},get F(){return F},get KIDS(){return KIDS},get CALL(){return CALL},get VIEW(){return VIEW},get LP(){return LP},same,status,gen,SKM,ACT,render,bk,joinCall,tutorBrief,piiCheck,safeSVG,get G(){return G},get LANG(){return LANG},tr,checkMath,safeIn,xray,parseHW,solveHW,league,streak,fluency,supportSignal,overlay,autopilot,EXAMS,VM,genVM,TT,runRedTeam,REDTEAM,translateDOM,itemMeta,CONCEPTS,MIS,SK,PLANS,flushEv,set NET_OFF(v){NET_OFF=v}};" if TEST else '')+'\n}'
html=(src/'shell.html').read_text(encoding='utf-8').replace('/*JS*/',js.replace('</script','<\\/script'))
out=pathlib.Path(__file__).parent.parent; out.mkdir(exist_ok=True)
(out/('test.html' if TEST else 'index.html')).write_text(html,encoding='utf-8')
if not TEST:
    # Also refresh web/index.html, the installable copy you put on Netlify:
    # the same page plus the manifest link and the offline service worker.
    web=html.replace('</head>','<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#2f5bd3"><link rel="apple-touch-icon" href="icon-192.png"></head>',1)
    i=web.rfind('</body>')
    web=web[:i]+'<script>if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});</script>'+web[i:]
    (out/'web'/'index.html').write_text(web,encoding='utf-8')
print(len(html))
