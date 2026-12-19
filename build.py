import re
html=open('index.html').read()
for f in ['data.js','glossary.js','lessons.js','shots.js','extras.js']:
    html=html.replace(f'<script src="{f}"></script>','<script>\n'+open(f).read()+'\n</script>')
open('On_phong_van_iOS.html','w').write(html)
