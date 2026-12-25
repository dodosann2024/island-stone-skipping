#!/usr/bin/env python3
"""
Lossless-geometry / visually-identical texture optimizer for glTF 2.0 binary (.glb).
Preserves all mesh vertices, indices, UVs, 18-bone skeleton, inverseBindMatrices, and skin weights
byte-for-byte, optimizing only oversized embedded textures (4096x4096 -> 2048/1024).
"""
import io
import json
import struct
import sys
from pathlib import Path
from PIL import Image


def pad4(b: bytes, fill: bytes = b"\x00") -> bytes:
    rem = len(b) % 4
    return b if rem == 0 else b + fill * (4 - rem)


def optimize_glb(src_path: Path, dst_path: Path):
    data = src_path.read_bytes()
    magic, version, total_len = struct.unpack_from("<4sII", data, 0)
    assert magic == b"glTF" and version == 2, f"Invalid GLB header: {magic} v{version}"

    json_len, json_type = struct.unpack_from("<II", data, 12)
    assert json_type == 0x4E4F534A, "Missing JSON chunk"
    gltf = json.loads(data[20 : 20 + json_len].decode("utf-8"))

    bin_header_off = 20 + json_len
    bin_len, bin_type = struct.unpack_from("<II", data, bin_header_off)
    assert bin_type == 0x004E4942, "Missing BIN chunk"
    bin_data = data[bin_header_off + 8 : bin_header_off + 8 + bin_len]

    img_bv_map = {}
    for idx, img in enumerate(gltf.get("images", [])):
        bv_idx = img.get("bufferView")
        if bv_idx is not None:
            img_bv_map[bv_idx] = (idx, img)

    new_bin_parts = []
    cur_off = 0

    for bv_idx, bv in enumerate(gltf.get("bufferViews", [])):
        old_off = bv.get("byteOffset", 0)
        old_len = bv["byteLength"]
        raw = bin_data[old_off : old_off + old_len]

        if bv_idx in img_bv_map:
            img_idx, img = img_bv_map[bv_idx]
            name = (img.get("name") or "").lower()
            im = Image.open(io.BytesIO(raw))
            orig_size = im.size

            out_buf = io.BytesIO()
            if "normal" in name:
                # Keep normal map as lossless PNG at 1024x1024 (clean tangent vectors, zero JPEG block noise)
                target = (1024, 1024) if orig_size[0] > 1024 else orig_size
                im_out = im.resize(target, Image.Resampling.LANCZOS) if target != orig_size else im
                im_out.save(out_buf, format="PNG", optimize=True, compress_level=9)
                img["mimeType"] = "image/png"
            elif "basecolor" in name or "albedo" in name or "diffuse" in name:
                # Keep basecolor at 2048x2048 with 4:4:4 chroma & q=92 for razor-sharp face/hat/clothing
                target = (2048, 2048) if orig_size[0] > 2048 else orig_size
                im_out = im.convert("RGB")
                if target != orig_size:
                    im_out = im_out.resize(target, Image.Resampling.LANCZOS)
                im_out.save(out_buf, format="JPEG", quality=92, subsampling=0, optimize=True)
                img["mimeType"] = "image/jpeg"
            else:
                # Roughness/metalness map at 1024x1024 high-quality JPEG
                target = (1024, 1024) if orig_size[0] > 1024 else orig_size
                im_out = im.convert("RGB")
                if target != orig_size:
                    im_out = im_out.resize(target, Image.Resampling.LANCZOS)
                im_out.save(out_buf, format="JPEG", quality=90, optimize=True)
                img["mimeType"] = "image/jpeg"

            new_raw = out_buf.getvalue()
            print(
                f"  img[{img_idx}] {img.get('name')}: {orig_size} -> {target} "
                f"{len(raw)/1048576:.2f} MB -> {len(new_raw)/1048576:.2f} MB ({img['mimeType']})"
            )
            raw = new_raw

        bv["byteOffset"] = cur_off
        bv["byteLength"] = len(raw)
        padded = pad4(raw, b"\x00")
        new_bin_parts.append(padded)
        cur_off += len(padded)

    new_bin = b"".join(new_bin_parts)
    gltf["buffers"][0]["byteLength"] = len(new_bin)

    new_json = pad4(json.dumps(gltf, separators=(",", ":")).encode("utf-8"), b" ")
    new_total = 12 + 8 + len(new_json) + 8 + len(new_bin)

    header = struct.pack("<4sII", b"glTF", 2, new_total)
    json_chunk = struct.pack("<II", len(new_json), 0x4E4F534A) + new_json
    bin_chunk = struct.pack("<II", len(new_bin), 0x004E4942) + new_bin

    dst_path.write_bytes(header + json_chunk + bin_chunk)
    print(
        f"Optimized {src_path.name}: {len(data)/1048576:.2f} MB ({len(data)} B) -> "
        f"{new_total/1048576:.2f} MB ({new_total} B), reduction={(1 - new_total/len(data))*100:.1f}%"
    )


if __name__ == "__main__":
    src = Path(sys.argv[1])
    dst = Path(sys.argv[2])
    optimize_glb(src, dst)
