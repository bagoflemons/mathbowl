import base64
js='\n'.join(open(f'src/{p}.js').read() for p in ['core','c1','c2','c3','bank','app'])
assert '</script' not in js.lower()
g=base64.b64encode(open('src/graduate.woff2','rb').read()).decode()
l=base64.b64encode(open('src/lexend.woff2','rb').read()).decode()
h=open('src/shell.html').read().replace('/*GRAD*/',"@font-face{font-family:Graduate;src:url(data:font/woff2;base64,"+g+") format('woff2');font-display:swap}@font-face{font-family:Lexend;font-weight:100 900;src:url(data:font/woff2;base64,"+l+") format('woff2');font-display:swap}")
open('index.html','w').write(h.replace('<!--SCRIPTS-->','<script>\n'+js+'\n</script>'))
