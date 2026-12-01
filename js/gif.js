/* A small GIF89a encoder for local, dependency-free animation export. */
(() => {
  'use strict';

  const palette = new Uint8Array(768);
  // 216 colour-cube entries and 40 neutral tones for monochrome portraits.
  for (let r = 0; r < 6; r++) for (let g = 0; g < 6; g++) for (let b = 0; b < 6; b++) {
    const i = (r * 36 + g * 6 + b) * 3;
    palette.set([r * 51, g * 51, b * 51], i);
  }
  for (let i = 0; i < 40; i++) {
    const v = Math.round(i * 255 / 39);
    palette.set([v, v, v], (216 + i) * 3);
  }

  function quantize(pixels) {
    const indices = new Uint8Array(pixels.length / 4);
    for (let i = 0, j = 0; i < pixels.length; i += 4, j++) {
      const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2];
      indices[j] = Math.max(r, g, b) - Math.min(r, g, b) < 18
        ? 216 + Math.round((r + g + b) * 39 / 765)
        : Math.round(r / 51) * 36 + Math.round(g / 51) * 6 + Math.round(b / 51);
    }
    return indices;
  }

  function compress(indices) {
    const bytes = [], dictionary = new Map();
    let width = 9, next = 258, buffer = 0, bits = 0;
    const write = code => {
      buffer |= code << bits; bits += width;
      while (bits >= 8) { bytes.push(buffer & 255); buffer >>>= 8; bits -= 8; }
    };
    const clear = () => { dictionary.clear(); width = 9; next = 258; };
    write(256);
    let prefix = indices[0];
    for (let i = 1; i < indices.length; i++) {
      const suffix = indices[i], key = prefix * 256 + suffix;
      const match = dictionary.get(key);
      if (match !== undefined) { prefix = match; continue; }
      write(prefix);
      // The decoder is one dictionary entry behind the encoder.
      if (next === (1 << width) && width < 12) width++;
      if (next < 4096) dictionary.set(key, next++);
      else { write(256); clear(); }
      prefix = suffix;
    }
    write(prefix);
    if (next === (1 << width) && width < 12) width++;
    write(257);
    if (bits) bytes.push(buffer & 255);
    return Uint8Array.from(bytes);
  }

  class GifWriter {
    constructor(width, height, delay = 8) {
      this.width = width; this.height = height; this.delay = delay;
      this.parts = [];
      this.add(...'GIF89a'.split('').map(c => c.charCodeAt(0)));
      this.word(width); this.word(height); this.add(0xf7, 0, 0);
      this.parts.push(palette);
      this.add(0x21, 0xff, 11, ...'NETSCAPE2.0'.split('').map(c => c.charCodeAt(0)), 3, 1, 0, 0, 0);
    }
    add(...bytes) { this.parts.push(Uint8Array.from(bytes)); }
    word(value) { this.add(value & 255, value >> 8 & 255); }
    frame(rgba) {
      if (rgba.length !== this.width * this.height * 4) throw Error('GIF frame size mismatch.');
      this.add(0x21, 0xf9, 4, 4); this.word(this.delay); this.add(0, 0);
      this.add(0x2c, 0, 0, 0, 0); this.word(this.width); this.word(this.height); this.add(0, 8);
      const data = compress(quantize(rgba));
      for (let i = 0; i < data.length; i += 255) {
        const block = data.subarray(i, i + 255);
        this.add(block.length); this.parts.push(block);
      }
      this.add(0);
    }
    finish() { this.add(0x3b); return new Blob(this.parts, {type: 'image/gif'}); }
  }
  window.GlyphGIF = GifWriter;
})();
