import type { HouseLocation, HousePhoto } from "@/data/houseLocations";

/* ==========================================================================
   Zero-dependency PKZIP STORE-mode (method 0) archive builder for browser
   downloads. Produces standard UTF-8 ZIP files compatible with Windows
   Explorer, macOS Archive Utility, and mobile Files apps.
   ========================================================================== */

const CRC32_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  CRC32_TABLE[i] = c >>> 0;
}

function crc32(data: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < data.length; i++) {
    crc = CRC32_TABLE[(crc ^ data[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function sanitizeSegment(input: string, maxLen = 60): string {
  const cleaned = input
    .replace(/[<>:"/\\|?*\u0000-\u001f]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[. ]+$/, "");
  if (cleaned.length <= maxLen) return cleaned || "photo";
  return cleaned.slice(0, maxLen).trim().replace(/[. ]+$/, "") || "photo";
}

function dosDateTime(date: Date): { time: number; dosDate: number } {
  const year = Math.max(1980, date.getFullYear());
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = Math.floor(date.getSeconds() / 2);
  const time = ((hours & 0x1f) << 11) | ((minutes & 0x3f) << 5) | (seconds & 0x1f);
  const dosDate = (((year - 1980) & 0x7f) << 9) | ((month & 0x0f) << 5) | (day & 0x1f);
  return { time, dosDate };
}

interface ZipEntry {
  nameBytes: Uint8Array;
  data: Uint8Array;
  crc: number;
  offset: number;
}

function buildZipStore(entries: Array<{ name: string; data: Uint8Array }>): Uint8Array {
  const encoder = new TextEncoder();
  const { time, dosDate } = dosDateTime(new Date());

  const prepared: ZipEntry[] = [];
  let offset = 0;
  let centralSize = 0;

  for (const item of entries) {
    const nameBytes = encoder.encode(item.name);
    const crc = crc32(item.data);
    prepared.push({ nameBytes, data: item.data, crc, offset });
    offset += 30 + nameBytes.length + item.data.length;
    centralSize += 46 + nameBytes.length;
  }

  const totalSize = offset + centralSize + 22;
  const out = new Uint8Array(totalSize);
  const view = new DataView(out.buffer);

  // Local file headers + file payloads
  let pos = 0;
  for (const entry of prepared) {
    view.setUint32(pos, 0x04034b50, true); // Local file header signature
    view.setUint16(pos + 4, 20, true); // Version needed (2.0)
    view.setUint16(pos + 6, 0x0800, true); // General purpose flag (UTF-8)
    view.setUint16(pos + 8, 0, true); // Compression method: STORE
    view.setUint16(pos + 10, time, true);
    view.setUint16(pos + 12, dosDate, true);
    view.setUint32(pos + 14, entry.crc, true);
    view.setUint32(pos + 18, entry.data.length, true); // Compressed size
    view.setUint32(pos + 22, entry.data.length, true); // Uncompressed size
    view.setUint16(pos + 26, entry.nameBytes.length, true);
    view.setUint16(pos + 28, 0, true); // Extra field length
    pos += 30;

    out.set(entry.nameBytes, pos);
    pos += entry.nameBytes.length;

    out.set(entry.data, pos);
    pos += entry.data.length;
  }

  // Central directory headers
  const centralOffset = pos;
  for (const entry of prepared) {
    view.setUint32(pos, 0x02014b50, true); // Central directory signature
    view.setUint16(pos + 4, 20, true); // Version made by
    view.setUint16(pos + 6, 20, true); // Version needed
    view.setUint16(pos + 8, 0x0800, true); // UTF-8 flag
    view.setUint16(pos + 10, 0, true); // Compression method: STORE
    view.setUint16(pos + 12, time, true);
    view.setUint16(pos + 14, dosDate, true);
    view.setUint32(pos + 16, entry.crc, true);
    view.setUint32(pos + 20, entry.data.length, true);
    view.setUint32(pos + 24, entry.data.length, true);
    view.setUint16(pos + 28, entry.nameBytes.length, true);
    view.setUint16(pos + 30, 0, true); // Extra length
    view.setUint16(pos + 32, 0, true); // Comment length
    view.setUint16(pos + 34, 0, true); // Disk number start
    view.setUint16(pos + 36, 0, true); // Internal attrs
    view.setUint32(pos + 38, 0, true); // External attrs
    view.setUint32(pos + 42, entry.offset, true); // Local header offset
    pos += 46;

    out.set(entry.nameBytes, pos);
    pos += entry.nameBytes.length;
  }

  // End of central directory record
  view.setUint32(pos, 0x06054b50, true);
  view.setUint16(pos + 4, 0, true); // Disk number
  view.setUint16(pos + 6, 0, true); // Disk with CD
  view.setUint16(pos + 8, prepared.length, true);
  view.setUint16(pos + 10, prepared.length, true);
  view.setUint32(pos + 12, centralSize, true);
  view.setUint32(pos + 16, centralOffset, true);
  view.setUint16(pos + 20, 0, true); // Comment length

  return out;
}

export async function downloadLocationZip(
  house: HouseLocation,
  photos: HousePhoto[],
  onProgress?: (done: number, total: number) => void,
): Promise<void> {
  if (photos.length === 0) return;

  const folderName = sanitizeSegment(house.name, 60);
  const total = photos.length;
  const usedNames = new Set<string>();
  const targetNames = photos.map((photo, idx) => {
    const num = String(idx + 1).padStart(2, "0");
    const safeCaption = sanitizeSegment(photo.caption, 60);
    const extMatch = photo.url.match(/\.(jpe?g|png|webp)(\?.*)?$/i);
    const ext = extMatch ? `.${extMatch[1].toLowerCase().replace("jpeg", "jpg")}` : ".jpg";
    let candidate = `${folderName}/${num} - ${safeCaption}${ext}`;
    let dup = 2;
    while (usedNames.has(candidate.toLowerCase())) {
      candidate = `${folderName}/${num} - ${safeCaption} (${dup})${ext}`;
      dup++;
    }
    usedNames.add(candidate.toLowerCase());
    return candidate;
  });

  const results: Array<Uint8Array | null> = new Array(total).fill(null);
  let nextIdx = 0;
  let done = 0;
  onProgress?.(0, total);

  const concurrency = Math.min(4, total);
  async function worker() {
    while (true) {
      const idx = nextIdx++;
      if (idx >= total) return;
      const res = await fetch(photos[idx].url);
      if (!res.ok) {
        throw new Error(`Failed to fetch ${photos[idx].url} (${res.status})`);
      }
      const buf = await res.arrayBuffer();
      results[idx] = new Uint8Array(buf);
      done++;
      onProgress?.(done, total);
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));

  const entries = targetNames.map((name, idx) => ({
    name,
    data: results[idx] ?? new Uint8Array(0),
  }));

  const zipBytes = buildZipStore(entries);
  const blob = new Blob([zipBytes as BlobPart], { type: "application/zip" });
  const objectUrl = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = `${folderName} - SALocations.zip`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => {
    URL.revokeObjectURL(objectUrl);
  }, 60_000);
}
