import fs from 'fs';
import { Font } from 'fonteditor-core';

export default class FontHandler {
    constructor(path) {
        const buf = fs.readFileSync(path);

        this.font = Font.create(buf, { type: 'ttf' });
    }

    changeSpaceSize(size = 600) {
        const fontObject = this.font.get();
        const glyph = fontObject.glyf?.find(x => Array.isArray(x.unicode) && x.unicode.includes(32));

        if (!glyph) return;
        glyph.advanceWidth = size;

        return this.font.write({ type: 'ttf' });
    }
}