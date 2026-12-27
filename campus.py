"""Draw the campus masthead with SVG primitives."""
import math,random
from pathlib import Path
random.seed(336)
s=['''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 310" width="840" height="310">
<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#a3cccb"/><stop offset=".93" stop-color="#ffeac3"/></linearGradient>
<linearGradient id="fade"><stop stop-color="#faf3e3"/><stop offset=".41" stop-color="#faf3e3" stop-opacity="0"/></linearGradient>
<linearGradient id="wall"><stop stop-color="#f1ca8c"/><stop offset="1" stop-color="#ffe3b2"/></linearGradient>
<pattern width="5" height="4" id="tile" patternUnits="userSpaceOnUse"><path d="M0 0v4h5" stroke="#982f24" opacity=".55" fill="none" stroke-width=".75"/></pattern>
<pattern width="13" height="8" id="stone" patternUnits="userSpaceOnUse"><path d="M0 0h13M0 4h13M7 4v4M1 0v4" stroke="#ae6036" opacity=".27" fill="none" stroke-width=".65"/></pattern>
<filter id="noise"><feTurbulence type="fractalNoise" baseFrequency=".66" numOctaves="3" stitchTiles="stitch"/></filter>
<g id="arch"><path fill="#8d492f" d="M0 0v-25a13.5 13.5 0 0 1 27 0V0"/><path fill="#3e3f36" d="M5 0v-23q0-12 10-14q12 2 12 13V0"/><path fill="none" stroke="#fce2aa" stroke-width="3" d="M-1 0v-25a14.5 14.5 0 0 1 29 0V0"/><path fill="#d18851" d="M-4-23h7v-3h-7m29 0h7v3h-7"/></g></defs>''']
add=s.append
def path(d,c):add(f'<path d="{d}" fill="{c}"/>')
def rect(x,y,w,h,c):add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}"/>')
def circ(x,y,r,c):add(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>')
def start(x,y,scale=1):add(f'<g transform="translate({x} {y}) scale({scale})">')
def end():add('</g>')
def roof(x,y,w,h):
 d=f'M{x} {y}h{w}l16 {h}h-{w+32}z'
 path(d,'#d66038');path(d,'url(#tile)');rect(x-16,y+h,w+32,4,'#883d2c');rect(x,y-1,w,2,'#f69255')
def tree(x,y,a,c,d):
 start(x,y,a)
 path('M-2 0l2-65 4 65M0-28l-16-23 16 18L13-53 1-28',c)
 for i in range(35):
  xx=random.randrange(-22,23); yy=random.randrange(-85,-36)
  circ(xx,yy,random.randrange(6,18),d if xx<0 and yy<-50 else c)
 end()
def palm(x,y,a):
 start(x,y,a)
 path('M-6 0Q5-69-2-148H4Q1-58 7 0','#554331')
 path('M-6 0Q5-69-2-148H1Q2-65-2 0','#a06b45')
 for i in range(18):
  add(f'<path d="M-2 {-i*8}l7 -2" stroke="#5b4430" stroke-width="1.6"/>')
 for j in range(16):
  side=(-1)**j
  dx=side*random.randrange(30,85)
  dy=random.randrange(-48,54)
  if j>10:dx=side*random.randrange(14,40);dy=random.randrange(38,70)
  bend=random.randrange(20,55)
  def pt(t):return (dx*t, -147+dy*t-bend*4*t*(1-t))
  c=random.choice(['#174c40','#2c6045','#356348','#536f41','#154838','#254e39'])
  if j>11:c='#103c32'
  pts=[]
  for k in range(13):
   t=k/12; xx,yy=pt(t)
   pts.append(f'{xx:.1f} {yy:.1f}')
   if k>0 and k<12:
    l=(1-t)**.5*random.uniform(11,24)
    path(f'M{xx:.1f} {yy-2:.1f}q{side*5} 0 {side*l*.8:.1f} {l:.1f}l{-side*l*.5:.1f} {-l*.5:.1f}l{side*2} 7L{xx-side*3:.1f} {yy:.1f}z',c)
  add('<path d="M'+'L'.join(pts)+'" fill="none" stroke="'+c+'" stroke-width="2.8"/>')
 end()
rect(0,0,840,310,'url(#sky)')
circ(515,119,83,'#ffe7a8')
for x,y,a in [(235,75,1),(673,93,1.1),(412,101,.5),(380,160,.6),(732,51,.45)]:
 start(x,y,a);path('M-95 0q14-5 31-5q6-13 25-10q8-20 36-12q11-26 43-17q17 6 21 26q22-6 31 9q29-1 53 9','#fff6db');end()
for x,y,a in [(413,51,1),(379,65,.67),(441,70,.57),(641,51,.72),(664,43,.56)]:
 start(x,y,a);path('M-11-3q6-1 11 3q6-6 13-5q-8 1-13 8q-4-5-11-6','#294e46');end()
path('M0 204Q150 190 237 151T347 161Q393 134 454 157T645 142T840 119V310H0','#a4ba98')
path('M0 239Q188 211 296 173Q373 147 452 189Q517 160 608 177Q719 111 840 164V310H0','#749a7b')
for x in range(135,855,39):tree(x,245,round(random.uniform(.5,1.04),2),'#548367','#72956b')
# Hoover Tower
start(548,0)
rect(-24,88,48,142,'url(#wall)');rect(24,88,14,142,'#cf935c')
rect(-24,88,62,145,'url(#stone)')
for x in [-17,-12,11,16]:
 rect(x,101,1.6,100,'#d9a267')
for y in range(109,208,19):
 rect(-2,y,5,10,'#986344');rect(30,y,3,10,'#78523d')
for y in [78,83,88,95]:
 rect(-28,y,69,3,'#af603b');rect(-29,y-2,70,2,'#ffe0a0')
rect(-24,54,49,25,'#ffe2a8');rect(25,54,13,25,'#dfaa6b')
for x in [-21,-9,3,15,27,33]:
 w=8 if x<26 else 4
 path(f'M{x} 77v-14a{w/2} 5 0 0 1 {w} 0v14','#563f34')
rect(-27,51,68,4,'#ac472b');rect(-26,50,65,2,'#f39351')
path('M-22 50Q-18 32 6 27Q28 30 36 50','#d05631')
path('M6 27Q30 30 36 50H18Q17 35 6 27','#9f422a')
for i in [-15,-8,0,10]:path(f'M5 28Q{i} 37 {i} 50h2Q{i+1} 38 5 28','#fb9151')
rect(2,21,7,8,'#eeb479');rect(5,12,1.6,10,'#7d4938');circ(6,20,3,'#91452f')
end()
for x,y,a in [(355,236,.57),(621,245,.63),(224,259,.78),(704,251,.75)]:palm(x,y,a)
# quadrangle and sandstone arcade
rect(137,231,703,72,'#e5ab6e');rect(137,231,703,72,'url(#stone)')
roof(145,210,698,21)
for x in range(152,842,35):add(f'<use href="#arch" x="{x}" y="288"/>')
rect(152,241,700,3,'#f9d89e');rect(152,288,700,7,'#da9d6a')
# Main facade and ornate central entry
start(447,0)
rect(-67,203,132,87,'url(#wall)');rect(65,202,29,88,'#c98454')
path('M-68 205L0 167L65 204','#ffdea0')
path('M0 167L65 204H99L38 167','#b84f31')
path('M-74 203L0 162L74 204L73 210L0 170L-74 211','#a74125')
path('M-61 206L0 173L61 206v37h-122','#c48853')
path('M-55 207L0 178L55 207v32h-110','#f7ce83')
for x in [-51,-35,-20,20,35,51]:
 rect(x-2,211,4,26,'#e69853');circ(x,208,4,'#fff0ba')
circ(0,204,19,'#a56a43');circ(0,204,16,'#ffdf96');circ(0,204,12,'#406361')
for i in range(8):circ(round(8*math.sin(i*math.pi/4),1),round(204+8*math.cos(i*math.pi/4),1),2.2,'#ffde88')
rect(-69,239,136,6,'#ad683f');rect(-70,238,137,3,'#ffedbe')
for x in [-53,-13,27]:add(f'<use href="#arch" x="{x}" y="288"/>')
rect(-67,204,132,84,'url(#stone)')
end()
for x in [282,312,580,611]:
 path(f'M{x-11} 288Q{x-14} 210 {x} 174Q{x+15} 211 {x+10} 288','#265446')
for x,y,a in [(301,288,1),(658,302,1.04),(787,294,1.37)]:palm(x,y,a)
for x in range(45,870,38):
 if 357<x<530:continue
 tree(x,317,round(random.uniform(.27,.53),2),'#224f3c','#537840')
path('M0 295Q157 288 334 297T840 286V310H0','#9caf62')
path('M245 310L417 288H477L528 310','#f5d4a8')
for x,y,a in [(174,329,1.3),(101,343,1.1),(735,358,.88),(822,319,1.1)]: tree(x,y,a,'#133f35','#265840')
for x in range(2,840,5):
 if 276<x<536:continue
 circ(x,random.randint(299,315),random.randint(3,9),'#174737')
for x in range(547,820,7):circ(x,random.randint(295,315),random.choice([1,2,3]),random.choice(['#ed9462','#e6bb63','#6e8043']))
add('<rect width="840" height="310" filter="url(#noise)" opacity=".085" style="mix-blend-mode:multiply"/><rect width="840" height="310" fill="url(#fade)"/></svg>')
Path('docs/assets/campus.svg').write_text(''.join(s))
