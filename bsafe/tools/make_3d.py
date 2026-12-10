"""Build 'photo-relief' GLB models from flat product photos.
Front: photo with white background cut away, inflated by distance transform.
Back: same silhouette, smoothed fabric colours (no pocket details), clearly a stand-in.
usage: python3 gen.py catalog.json sprites_dir out_dir
"""
import json, struct, sys, io
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi

cat_path, sdir, odir = sys.argv[1:4]
D = json.load(open(cat_path))

def photo(imgid):
    k = D["sp"][imgid]; n, c = k // 16, k % 16
    im = Image.open(f"{sdir}/{n}.webp").convert("RGB")
    x, y = (c % 4) * 720, (c // 4) * 720
    return im.crop((x, y, x + 720, y + 720))

def mask_of(im):
    a = np.asarray(im).astype(np.int16)
    white = (a.min(axis=2) > 232) & ((a.max(axis=2) - a.min(axis=2)) < 18)
    lab, n = ndi.label(white)
    border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bg = np.isin(lab, list(border))
    # enclosed white holes that are large (gap between straps etc.)
    sizes = ndi.sum(white, lab, range(n + 1))
    big = np.where(sizes > 900 * UP * UP)[0]
    bg |= np.isin(lab, [b for b in big if b != 0])
    m = ~bg
    m = ndi.binary_opening(m, iterations=2 * UP)
    m = ndi.binary_fill_holes(m) & ~np.isin(lab, [b for b in big if b != 0 and b not in border]) if False else m
    lab2, n2 = ndi.label(m)
    if n2 > 1:
        sz = ndi.sum(m, lab2, range(1, n2 + 1))
        keep = [i + 1 for i, s in enumerate(sz) if s > 0.02 * sz.max()]
        m = np.isin(lab2, keep)
    m = ndi.binary_erosion(m, iterations=1)
    return m

def bleed(arr, m, it=14):
    """push edge colours outward so texture sampling at the seam has no white halo"""
    a = arr.astype(np.float32).copy(); cur = m.copy()
    for _ in range(it):
        grow = ndi.binary_dilation(cur) & ~cur
        if not grow.any(): break
        acc = np.zeros_like(a); cnt = np.zeros(m.shape, np.float32)
        for dy in (-1, 0, 1):
            for dx in (-1, 0, 1):
                sh = np.roll(np.roll(cur, dy, 0), dx, 1)
                acc += np.roll(np.roll(a, dy, 0), dx, 1) * sh[..., None]
                cnt += sh
        ok = grow & (cnt > 0)
        a[ok] = acc[ok] / cnt[ok, None]; cur = cur | ok
    return a.clip(0, 255).astype(np.uint8)

def jpg(arr, q=90):
    b = io.BytesIO(); Image.fromarray(arr).save(b, "JPEG", quality=q, optimize=True, progressive=False); return b.getvalue()

UP = 2
def build(imgid, out, depth=0.23, step=4):
    im = photo(imgid).resize((720 * UP, 720 * UP), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=2, percent=60, threshold=2))
    m = mask_of(im)
    ys, xs = np.where(m); pad = 6
    L = 720 * UP - 1
    y0, y1, x0, x1 = max(ys.min() - pad, 0), min(ys.max() + pad, L), max(xs.min() - pad, 0), min(xs.max() + pad, L)
    im = im.crop((x0, x0 and y0 or y0, x1 + 1, y1 + 1)) if False else im.crop((x0, y0, x1 + 1, y1 + 1))
    m = m[y0:y1 + 1, x0:x1 + 1]
    H, W = m.shape
    arr = np.asarray(im)
    front = bleed(arr, m)
    # back: big median smoothing of the fabric inside the mask -> colour zones only
    sm = Image.fromarray(front).filter(ImageFilter.MedianFilter(31)).filter(ImageFilter.GaussianBlur(5))
    back = np.asarray(sm).astype(np.float32) * 0.9
    back = back.clip(0, 255).astype(np.uint8)[:, ::-1]  # mirrored so it lines up when seen from behind
    # height field
    dt = ndi.distance_transform_edt(m)
    dt = ndi.gaussian_filter(dt, 3 * UP)
    # steep rim: front photo would stretch there, fade it into smoothed fabric colour
    w = np.clip(dt / (0.10 * dt.max()), 0, 1); w = w * w * (3 - 2 * w)
    smooth = np.asarray(sm).astype(np.float32)
    front = (front.astype(np.float32) * w[..., None] + smooth * (1 - w[..., None])).clip(0, 255).astype(np.uint8)
    scale = max(H, W)
    h = np.sqrt(np.clip(dt, 0, None) / dt.max()) * depth
    # tiny fabric relief from luminance (pockets, seams) on the front only
    lum = ndi.gaussian_filter(arr.mean(axis=2) / 255.0, 1.2 * UP)
    relief = (lum - ndi.gaussian_filter(lum, 8 * UP)) * 0.02
    gy = list(range(0, H, step)); gx = list(range(0, W, step))
    if gy[-1] != H - 1: gy.append(H - 1)
    if gx[-1] != W - 1: gx.append(W - 1)
    gm = m[np.ix_(gy, gx)]
    # vertex inside if pixel in mask; edge vertices (touching outside) get zero height
    inside = gm
    edge = inside & ~ndi.binary_erosion(inside, border_value=0)
    idx = -np.ones(gm.shape, np.int64)
    pos, uv, hv = [], [], []
    for j, y in enumerate(gy):
        for i, x in enumerate(gx):
            if inside[j, i]:
                idx[j, i] = len(pos)
                pos.append(((x - W / 2) / scale, (H / 2 - y) / scale))
                uv.append((x / (W - 1), y / (H - 1)))
                hv.append(0.0 if edge[j, i] else h[y, x])
    pos = np.array(pos, np.float32); uv = np.array(uv, np.float32); hv = np.array(hv, np.float32)
    rel = np.array([0.0 if edge[j, i] else relief[y, x] for j, y in enumerate(gy) for i, x in enumerate(gx) if inside[j, i]], np.float32)
    tris = []
    for j in range(len(gy) - 1):
        for i in range(len(gx) - 1):
            a, b, c, d = idx[j, i], idx[j, i + 1], idx[j + 1, i], idx[j + 1, i + 1]
            if a >= 0 and c >= 0 and b >= 0: tris.append((a, c, b))
            if b >= 0 and c >= 0 and d >= 0: tris.append((b, c, d))
            if a >= 0 and c >= 0 and d >= 0 and b < 0: tris.append((a, c, d))
            if a >= 0 and b >= 0 and d >= 0 and c < 0: tris.append((a, d, b))
    tris = np.array(tris, np.uint32)
    n = len(pos)
    P_f = np.c_[pos, hv + rel]; P_b = np.c_[pos, -hv * 0.85]
    UV_b = uv.copy(); UV_b[:, 0] = 1 - UV_b[:, 0]
    T_b = tris[:, [0, 2, 1]]

    def normals(P, T):
        N = np.zeros_like(P)
        fn = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]])
        for k in range(3): np.add.at(N, T[:, k], fn)
        N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9
        return N.astype(np.float32)
    prims = [(P_f.astype(np.float32), normals(P_f, tris), uv, tris), (P_b.astype(np.float32), normals(P_b, T_b), UV_b, T_b)]
    texs = [jpg(front), jpg(back, 80)]
    write_glb(out, prims, texs)
    print(out, n, len(tris), [len(t) for t in texs], "aspect", W / H)

def write_glb(path, prims, texs):
    bin_ = bytearray(); views = []; acc = []
    def add(data, target=None, stride=None):
        while len(bin_) % 4: bin_.append(0)
        off = len(bin_); bin_.extend(data)
        v = {"buffer": 0, "byteOffset": off, "byteLength": len(data)}
        if target: v["target"] = target
        if stride: v["byteStride"] = stride
        views.append(v); return len(views) - 1
    meshes_prims = []
    for k, (P, N, UV, T) in enumerate(prims):
        a0 = len(acc)
        assert np.abs(P).max() < 1
        Pq = np.zeros((len(P), 4), np.int16); Pq[:, :3] = np.round(P * 32767)
        Nq = np.zeros((len(N), 4), np.int8); Nq[:, :3] = np.round(N * 127)
        Uq = np.round(np.clip(UV, 0, 1) * 65535).astype(np.uint16)
        Pd = Pq[:, :3] / 32767.0
        acc.append({"bufferView": add(Pq.tobytes(), 34962, 8), "componentType": 5122, "normalized": True, "count": len(P), "type": "VEC3", "min": Pd.min(0).tolist(), "max": Pd.max(0).tolist()})
        acc.append({"bufferView": add(Nq.tobytes(), 34962, 4), "componentType": 5120, "normalized": True, "count": len(N), "type": "VEC3"})
        acc.append({"bufferView": add(Uq.tobytes(), 34962, 4), "componentType": 5123, "normalized": True, "count": len(UV), "type": "VEC2"})
        it = T.astype(np.uint16 if len(P) < 65535 else np.uint32)
        acc.append({"bufferView": add(it.ravel().tobytes(), 34963), "componentType": 5123 if it.dtype == np.uint16 else 5125, "count": T.size, "type": "SCALAR"})
        meshes_prims.append({"attributes": {"POSITION": a0, "NORMAL": a0 + 1, "TEXCOORD_0": a0 + 2}, "indices": a0 + 3, "material": k})
    imgs = [{"bufferView": add(t), "mimeType": "image/jpeg"} for t in texs]
    gltf = {"asset": {"version": "2.0", "generator": "bsafe photo-relief"}, "extensionsUsed": ["KHR_mesh_quantization"], "extensionsRequired": ["KHR_mesh_quantization"],
            "scene": 0, "scenes": [{"nodes": [0]}], "nodes": [{"mesh": 0}],
            "meshes": [{"primitives": meshes_prims}],
            "materials": [{"pbrMetallicRoughness": {"baseColorTexture": {"index": i}, "metallicFactor": 0, "roughnessFactor": 0.92}, "doubleSided": False} for i in range(len(texs))],
            "textures": [{"source": i, "sampler": 0} for i in range(len(texs))],
            "samplers": [{"magFilter": 9729, "minFilter": 9987, "wrapS": 33071, "wrapT": 33071}],
            "images": imgs, "accessors": acc, "bufferViews": views, "buffers": [{"byteLength": 0}]}
    while len(bin_) % 4: bin_.append(0)
    gltf["buffers"][0]["byteLength"] = len(bin_)
    js = json.dumps(gltf, separators=(",", ":")).encode()
    while len(js) % 4: js += b" "
    with open(path, "wb") as f:
        f.write(struct.pack("<III", 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(bin_)))
        f.write(struct.pack("<II", len(js), 0x4E4F534A)); f.write(js)
        f.write(struct.pack("<II", len(bin_), 0x004E4942)); f.write(bin_)

for imgid, name in [(a, b) for a, b in json.loads(sys.argv[4])]:
    build(imgid, f"{odir}/{name}.glb")
