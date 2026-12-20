import base64,io
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
for w in [600,800]:
 f=TTFont(io.BytesIO(base64.b64decode(open('../cloudflare/day/plus-jakarta-sans.woff2.b64').read())))
 f.flavor=None
 instantiateVariableFont(f,{'wght':w},inplace=True)
 f.save('Jak%d.ttf'%w)
