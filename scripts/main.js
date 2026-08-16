import fs from 'fs';
import FontHandler from "./fontHandler.js";

const font = new FontHandler('../ChunkyEdges_Regular.ttf');

const buf = font.changeSpaceSize(600);

if (buf) fs.writeFileSync('new_font.ttf', buf);