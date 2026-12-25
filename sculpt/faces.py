from PIL import Image
B=dict(mook=(140,65,48),toad=(125,150,105),charger=(138,70,60),jonus=(95,95,82),neighbor=(125,80,60),pyro=(135,88,50),slimak=(130,90,82),cloud=(130,145,98),
bulwark=(130,62,62),fan=(125,88,52),fuse=(135,135,102),tater=(140,100,78),burrito=(132,60,54),slayer=(135,55,45),
mummy=(138,90,68),trash=(130,155,118),gasbag=(130,128,112),bidet=(118,150,112),assman=(105,75,60),
digger=(142,95,75),rubbler=(120,65,66),chin=(128,58,50),stalker=(135,115,50),hosi=(142,72,55),quake=(130,45,46),
spark=(130,110,80),coil=(128,60,58),dj=(150,90,72),crackler=(135,45,45),
pasta=(140,65,48),bait=(135,150,115),chief=(135,58,46),weaver=(146,70,62),gold=(140,65,50),plat=(105,140,62),str=(115,130,92),hydmon=(140,72,58))
T=144; C=6; ks=list(B); S=Image.new('RGBA',(T*C,T*((len(ks)+C-1)//C)))
for i,k in enumerate(ks):
    im=Image.open(f'/tmp/lex/{k}.png').convert('RGBA'); x,y,h=[v*4 for v in B[k]]; f=Image.new('RGBA',(2*h,2*h)); f.paste(im,(h-x,h-y)); f=f.resize((T,T),Image.LANCZOS); S.paste(f,(i%C*T,i//C*T))
    bb=im.getchannel('A').point(lambda v:255 if v>12 else 0).getbbox(); print(k,bb) if (bb[0]<4 or bb[2]>1036 or bb[1]<4 or bb[3]>1196) else 0
    if k=='weaver':
        a=im.getchannel('A'); from PIL import ImageChops; g=Image.new('L',(1040,1200)); g.putdata([int(255*min(1,min(x,1039-x)/150,(1199-y)/170)) for y in range(1200) for x in range(1040)]); im.putalpha(ImageChops.multiply(a,g))
    im.resize((520,600),Image.LANCZOS).save(f'/tmp/lexo/e_{k}.webp',quality=86,method=6)
S.save('/tmp/lexo/faces.webp',quality=88,method=6); b=Image.new('RGB',S.size,(24,36,92)); b.paste(S,(0,0),S); b.save('/tmp/z.jpg'); print(' '.join(ks))
