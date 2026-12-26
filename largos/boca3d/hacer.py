import cv2, numpy as np
im = cv2.imread("../mascota3d.png", cv2.IMREAD_UNCHANGED)
bgr, a = im[:,:,:3].copy(), im[:,:,3]
x0,y0,x1,y1 = 405,395,620,520
roi = bgr[y0:y1,x0:x1].astype(int)
b,g,r = roi[:,:,0],roi[:,:,1],roi[:,:,2]
# piel: r alto, r-b ~ 60-110, g intermedio. boca: dientes (claros, poco rojo relativo) o interior oscuro/rojo
skin = (r>190)&(g>140)&(r-b>45)&(r-b<120)&(r-g<70)
m = (~skin).astype(np.uint8)*255
# quedarnos con el componente mayor (la boca)
n,lab,st,_ = cv2.connectedComponentsWithStats(m)
k = 1+np.argmax(st[1:,cv2.CC_STAT_AREA]); m = np.where(lab==k,255,0).astype(np.uint8)
m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((9,9),np.uint8))
m = cv2.dilate(m, np.ones((7,7),np.uint8))
full = np.zeros(a.shape,np.uint8); full[y0:y1,x0:x1]=m
cv2.imwrite("mask.png", full)
ys,xs = np.where(full>0); print("boca bbox", xs.min(),ys.min(),xs.max(),ys.max())
mk = full
# boca cerrada: rellenar con piel (inpaint) y dibujar una sonrisa cerrada siguiendo el borde superior
base = cv2.inpaint(bgr, mk, 12, cv2.INPAINT_TELEA)
base = cv2.GaussianBlur(base, (0,0), 1.2)*0 + base
cols = np.where(mk.max(0)>0)[0]; xa, xb = cols.min()+14, cols.max()-14
top = {x: np.where(mk[:,x]>0)[0].min() for x in range(xa, xb+1)}
bot = {x: np.where(mk[:,x]>0)[0].max() for x in range(xa, xb+1)}
pts = np.array([[x, int(top[x]*0.55 + bot[x]*0.45)] for x in range(xa, xb+1, 3)], np.int32)
cerrada = base.copy()
cv2.polylines(cerrada, [pts+[0,4]], False, (95,110,190), 9, cv2.LINE_AA)   # labio inferior rosado
cv2.polylines(cerrada, [pts], False, (40,45,95), 5, cv2.LINE_AA)            # línea de la boca
cerrada = cv2.GaussianBlur(cerrada,(3,3),0)*(mk[...,None]>0) + cerrada*(mk[...,None]==0)
def aplastar(f):
    ys = np.where(mk.max(1)>0)[0]; ya, yb = ys.min(), ys.max()
    h = yb-ya+1; h2 = max(4,int(h*f))
    orig = bgr[ya:yb+1].copy(); om = mk[ya:yb+1].copy()
    sq = cv2.resize(orig, (orig.shape[1], h2)); sqm = cv2.resize(om, (om.shape[1], h2))
    sqm = cv2.GaussianBlur(sqm, (0,0), 2.5).astype(float)[...,None]/255
    out = base.copy(); dy = ya + int(h*(0.12 if f>0.4 else 0.17))
    seg = out[dy:dy+h2].astype(float)
    out[dy:dy+h2] = (sq*sqm + seg*(1-sqm)).astype(np.uint8)
    return out
media = aplastar(0.55); cerrada = aplastar(0.78)
feather = cv2.GaussianBlur(mk,(0,0),2.5).astype(float)[...,None]/255
for nombre, img in [("cerrada", cerrada), ("media", media), ("abierta", bgr)]:
    out = (img.astype(float)*feather + bgr.astype(float)*(1-feather)).astype(np.uint8) if nombre!="abierta" else bgr
    # sólo la zona de la cara, para que las capas pesen poco
    cv2.imwrite(f"{nombre}.png", np.dstack([out, a]))
