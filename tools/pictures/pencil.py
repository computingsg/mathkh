# Turns a finished scene into a coloured-pencil drawing on cream paper: same content, new medium.
# Usage: python3 tools/pictures/pencil.py OUT_DIR/ img/p1/x.webp ...   (writes OUT_DIR/p1-x.png; needs numpy and opencv)
import sys, numpy as np, cv2
from pathlib import Path
def noise(h,w,seed):
    return np.random.default_rng(seed).integers(0,256,(h,w),np.uint8)
_c={}
def tex(h,w):
    if (h,w) in _c: return _c[(h,w)]
    n=noise(h,w,7)
    def streak(ang,L):
        k=np.zeros((L,L),np.float32); c=L//2
        dx,dy=np.cos(np.radians(ang))*c,np.sin(np.radians(ang))*c
        cv2.line(k,(int(round(c-dx)),int(round(c+dy))),(int(round(c+dx)),int(round(c-dy))),1,1); k/=k.sum()
        t=cv2.filter2D(n.astype(np.float32),-1,k); t=(t-t.mean())/t.std(); return t
    a,b=streak(52,23),streak(128,19)
    g=cv2.GaussianBlur(n.astype(np.float32),(0,0),1.0); g=(g-g.mean())/g.std()
    _c[(h,w)]=(a,b,g); return _c[(h,w)]
def pencil(img,lift=.36,sat=.88):
    h,w=img.shape[:2]
    s=cv2.bilateralFilter(img,7,28,7).astype(np.float32)/255
    g=cv2.cvtColor(s,cv2.COLOR_BGR2GRAY)
    # contour lines: difference of dodge
    blur=cv2.GaussianBlur(1-g,(0,0),3.2); line=np.clip(g/(1-blur+1e-3),0,1)
    line=np.clip((line-.62)/.38,0,1)
    grey=g[...,None]; c=grey+(s-grey)*sat
    paper=np.array([.92,.965,.99],np.float32)   # BGR cream
    c=paper*(lift)+c*(1-lift)                    # pigment thins out, darks lift
    dark=1-g
    a,b,gr=tex(h,w)
    st=np.clip(.044*a+.02*b*(dark>.5)+.04*gr,-.22,.22)*(.55+.9*dark)
    c=c+st[...,None]*(paper-c*.4)
    c=c*paper/paper.max()
    lc=np.array([.22,.27,.36],np.float32)
    m=((1-line)*.62)[...,None]
    c=c*(1-m)+lc*m
    return (np.clip(c,0,1)*255).astype(np.uint8)
if __name__=='__main__':
    for p in sys.argv[2:]:
        cv2.imwrite(sys.argv[1]+Path(p).parent.name+'-'+Path(p).stem+'.png',pencil(cv2.imread(p)))
