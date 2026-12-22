#!/usr/bin/env python3
"""Write a copy of a Firefox omni.ja / language pack with SnowFox branding.

Usage: rebrand.py SOURCE TARGET
"""
import base64
import os
import re
import struct
import sys
import zipfile
import zlib

ICON_DIR = "/usr/share/icons/hicolor"
NAMES = {"short": "SnowFox", "shorter": "SnowFox", "shortcut": "SnowFox",
         "product": "SnowFox", "full": "SnowFox Browser"}


def entries(path):
    """Yield (name, bytes). Mozilla's optimized omni.ja puts the central
    directory first, which the zipfile module cannot read."""
    with open(path, "rb") as handle:
        data = handle.read()
    end = data.rfind(b"PK\x05\x06")
    count, _, pos = struct.unpack("<HII", data[end + 10:end + 20])
    for _ in range(count):
        head = struct.unpack("<IHHHHHHIIIHHHHHII", data[pos:pos + 46])
        method, size, name_len, extra_len, comment_len, local = (
            head[4], head[8], head[10], head[11], head[12], head[16])
        name = data[pos + 46:pos + 46 + name_len].decode()
        pos += 46 + name_len + extra_len + comment_len
        local_name, local_extra = struct.unpack("<HH", data[local + 26:local + 30])
        start = local + 30 + local_name + local_extra
        raw = data[start:start + size]
        yield name, zlib.decompress(raw, -15) if method == 8 else raw


def rebrand(name, data):
    if name.endswith("branding/brand.ftl"):
        return re.sub(
            r"^(-brand-(shorter|short|shortcut|product|full)-name\s*=).*$",
            lambda m: f"{m[1]} {NAMES[m[2]]}",
            data.decode(), flags=re.M).encode()
    if name.endswith("branding/brand.properties"):
        return re.sub(
            r"^(brand(Shorter|Short|Full)Name\s*=).*$",
            lambda m: f"{m[1]}{NAMES[m[2].lower()]}",
            data.decode(), flags=re.M).encode()
    logo = re.search(r"content/branding/(?:icon(\d+)\.png|about[\w-]*?(@2x)?\.(png|svg))$", name)
    if logo:
        size = logo[1] or ("512" if logo[2] else "256")
        if size == "16":
            size = "32"  # there is no 16px SnowFox icon
        replacement = f"{ICON_DIR}/{size}x{size}/apps/snowfox-browser.png"
        if os.path.exists(replacement):
            with open(replacement, "rb") as handle:
                image = handle.read()
            if logo[3] != "svg":
                return image
            return (b'<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256">'
                    b'<image width="256" height="256" href="data:image/png;base64,'
                    + base64.b64encode(image) + b'"/></svg>')
    return data


def main(source, target):
    tmp = f"{target}.tmp.{os.getpid()}"
    with zipfile.ZipFile(tmp, "w", zipfile.ZIP_STORED) as out:
        for name, data in entries(source):
            out.writestr(name, rebrand(name, data))
    os.replace(tmp, target)


if __name__ == "__main__":
    main(*sys.argv[1:])
