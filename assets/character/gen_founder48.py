"""Founder sprite generator (48x64). Run: python3 gen_founder48.py -> founder.json + founder-sheet.png"""
import json
from PIL import Image, ImageDraw
W,H=48,64
PAL={'k':'#111111','h':'#2B2623','G':'#8F8B86','s':'#C58F63','p':'#AD7850','m':'#8E5A3E','r':'#7A2A2A','e':'#111111','w':'#FFFFFF',
     'b':'#5A3A28','a':'#4A2F20','d':'#3A2418','l':'#7A5238','t':'#FFFFFF','y':'#E4E4E4','j':'#3B63A8','q':'#5A85CC',
     'o':'#FF6A00','O':'#D95500','g':'#9A9A9A'}
def build(arms='down',hy=0,mouth=False,lr=0,rr=0,la=0,ra=0,shift=0):
    g=[['.']*W for _ in range(H)]
    def R(x0,y0,x1,y1,c):
        for y in range(y0,y1+1):
            for x in range(x0,x1+1):
                if 0<=x<W and 0<=y<H: g[y][x]=c
    # legs and shoes
    R(13,45,34,49,'j'); R(23,45,24,49,'j')
    R(14,50,22,58-lr,'j'); R(25,50,33,58-rr,'j'); R(15,50,15,58-lr,'q'); R(32,50,32,58-rr,'q')
    for x0,x1,r,tx0,tx1,l0,l1 in((12,22,lr,12,15,17,20),(25,35,rr,32,35,27,30)):
        sy=59-r; R(x0,sy,x1,sy+2,'o'); R(x0,sy+3,x1,sy+3,'w'); R(tx0,sy+1,tx1,sy+2,'O'); R(l0,sy,l1,sy,'w')
    # jacket, shirt, lapels, pockets
    R(12,26,35,26,'b'); R(10,27,37,44,'b'); R(10,27,10,44,'d'); R(37,27,37,44,'d')
    R(19,26,28,44,'t'); R(21,26,26,28,'y'); R(17,27,19,35,'l'); R(28,27,30,35,'l')
    R(18,36,19,44,'d'); R(28,36,29,44,'d'); R(13,38,18,39,'d'); R(29,38,34,39,'d')
    R(21,22,26,25,'s'); R(21,22,26,23,'p'); R(19,24,22,27,'w'); R(25,24,28,27,'w')
    # head
    def Rh(x0,y0,x1,y1,c): R(x0,y0+hy,x1,y1+hy,c)
    Rh(16,8,31,22,'s'); Rh(16,22,16,22,'.'); Rh(31,22,31,22,'.'); Rh(14,12,15,16,'p'); Rh(32,12,33,16,'p')
    Rh(20,3,27,3,'h'); Rh(18,4,29,4,'h'); Rh(16,5,31,5,'h'); Rh(15,6,32,7,'h'); Rh(15,8,17,11,'h'); Rh(30,8,32,11,'h')
    for (x,y) in [(15,7),(16,8),(17,9),(16,10),(32,7),(31,8),(30,9),(31,10),(16,6),(31,6)]: g[y+hy][x]='G'
    Rh(23,22,24,22,'p'); Rh(18,11,21,11,'h'); Rh(19,10,21,10,'h'); Rh(26,11,29,11,'h'); Rh(26,10,28,10,'h')
    Rh(23,16,24,18,'p'); g[18+hy][22]='p'; g[18+hy][25]='p'
    if mouth: Rh(22,20,25,21,'r')
    else: Rh(22,20,25,20,'m'); g[19+hy][21]='m'; g[19+hy][26]='m'
    Rh(18,14,21,15,'w'); Rh(26,14,29,15,'w'); Rh(19,14,20,15,'e'); Rh(27,14,28,15,'e')
    # arms (drawn over head where needed)
    def aL(d=0): R(6,27+d,9,41+d,'a'); R(6,40+d,9,41+d,'d'); R(6,42+d,9,46+d,'s')
    def aR(d=0): R(38,27+d,41,41+d,'a'); R(38,40+d,41,41+d,'d'); R(38,42+d,41,46+d,'s')
    if arms=='down': aL(la); aR(ra)
    elif arms=='talk': aL(); R(38,27,41,34,'a'); R(40,31,44,34,'a'); R(43,31,44,34,'d'); R(45,28,47,34,'s')
    elif arms=='point': aL(); R(38,28,45,32,'a'); R(43,28,44,32,'d'); R(46,28,47,32,'s')
    elif arms=='think':
        aL(); R(38,27,41,36,'a'); R(30,33,41,36,'a'); R(30,26,33,36,'a'); R(30,26,33,27,'d'); R(29,20,33,25,'s')
    elif arms=='shrug':
        R(6,27,9,34,'a'); R(2,28,5,36,'a'); R(2,35,5,36,'d'); R(1,23,5,27,'s')
        R(38,27,41,34,'a'); R(42,28,45,36,'a'); R(42,35,45,36,'d'); R(42,23,46,27,'s')
    elif arms=='up':
        R(6,10,9,30,'a'); R(6,29,9,30,'d'); R(5,4,10,9,'s'); R(38,10,41,30,'a'); R(38,29,41,30,'d'); R(37,4,42,9,'s')
    elif arms=='laptop':
        R(6,27,9,38,'a'); R(38,27,41,38,'a'); R(8,36,13,41,'a'); R(34,36,39,41,'a')
        R(14,36,33,46,'g'); R(14,36,33,36,'y'); R(22,39,25,42,'o'); R(11,42,15,46,'s'); R(32,42,36,46,'s')
    if shift: g=g[shift:]+[['.']*W for _ in range(shift)]
    out=[r[:] for r in g]
    for y in range(H):
        for x in range(W):
            if g[y][x]=='.':
                for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
                    nx,ny=x+dx,y+dy
                    if 0<=nx<W and 0<=ny<H and g[ny][nx]!='.': out[y][x]='k'; break
    return [''.join(r) for r in out]
F={'idle_0':build(),'idle_1':build(hy=1),'talk_0':build(arms='talk',mouth=True),'talk_1':build(),
 'walk_0':build(lr=2,ra=-2),'walk_1':build(),'walk_2':build(rr=2,la=-2),'walk_3':build(),
 'point_0':build(arms='point'),'think_0':build(arms='think'),'shrug_0':build(arms='shrug'),
 'celebrate_0':build(arms='up',mouth=True),'celebrate_1':build(arms='up',mouth=True,shift=3),'hold_laptop_0':build(arms='laptop')}
if __name__=='__main__':
    json.dump({'name':'founder','grid':[W,H],'palette':{'.':None,**PAL},'frames':F},open('founder.json','w'),indent=1)
    def render(rows,s):
        im=Image.new('RGB',(W*s,H*s),'white'); d=ImageDraw.Draw(im)
        for y,r in enumerate(rows):
            for x,c in enumerate(r):
                if c!='.': d.rectangle([x*s,y*s,x*s+s-1,y*s+s-1],fill=PAL[c])
        return im
    s=4; cols=7; names=list(F); cw,ch=W*s+16,H*s+30
    sheet=Image.new('RGB',(cols*cw,2*ch),'white'); d=ImageDraw.Draw(sheet)
    for i,n in enumerate(names):
        x,y=(i%cols)*cw+8,(i//cols)*ch+6
        sheet.paste(render(F[n],s),(x,y)); d.text((x,y+H*s+6),n,fill='#4A4A4A')
    sheet.save('founder-sheet.png'); render(F['idle_0'],10).save('founder-hero.png'); print(len(F),'frames')
