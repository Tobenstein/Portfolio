import { writeFileSync } from 'node:fs';
import sharp from 'sharp';
// Original vector artwork: each brick is an axis-aligned rectangular solid.
// Projection preserves a shared stud grid and consistent brick height.
const parts = [];
const project = (x, y, z) => [430 + (x - y) * 27, 390 + (x + y) * 13 - z * 31];
const polygon = (points, fill) =>
  `<polygon points="${points.map((p) => project(...p).join(',')).join(' ')}" fill="${fill}" stroke="#133a32" stroke-width="1.2"/>`;
function brick(x, y, z, w, colour) {
  parts.push(
    polygon(
      [
        [x, y + 2, z],
        [x + w, y + 2, z],
        [x + w, y + 2, z + 1],
        [x, y + 2, z + 1],
      ],
      colour,
    ),
  );
  parts.push(
    polygon(
      [
        [x + w, y, z],
        [x + w, y + 2, z],
        [x + w, y + 2, z + 1],
        [x + w, y, z + 1],
      ],
      colour,
    ),
  );
  parts.push(
    polygon(
      [
        [x, y, z + 1],
        [x + w, y, z + 1],
        [x + w, y + 2, z + 1],
        [x, y + 2, z + 1],
      ],
      colour,
    ),
  );
  for (let i = 0; i < w; i++)
    for (let j = 0; j < 2; j++) {
      const [cx, cy] = project(x + i + 0.5, y + j + 0.5, z + 1);
      parts.push(
        `<ellipse cx="${cx}" cy="${cy - 2}" rx="9" ry="4.5" fill="${colour}" stroke="#133a32" stroke-width="1"/>`,
      );
    }
}
brick(0, 0, 0, 2, '#38768a');
brick(6, 0, 0, 2, '#568466');
brick(0, 0, 1, 2, '#d0a43a');
brick(6, 0, 1, 2, '#b94b3b');
brick(0, 0, 2, 2, '#b94b3b');
brick(6, 0, 2, 2, '#38768a');
brick(-4, 3, 0, 2, '#d0a43a');
brick(2, 5, 0, 2, '#568466');
brick(5, -5, 0, 8, '#38768a');
brick(10, 4, 0, 2, '#b94b3b');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#dfeae3"/><circle cx="540" cy="325" r="260" fill="#edf2e9"/><g>${parts.join('')}</g><g fill="none" stroke="#6b8975" stroke-width="2" stroke-dasharray="6 7"><path d="M850 170v-70h35v45h70v-45h35v70z"/><path d="M1010 170V85h35v85z"/></g><g fill="#133a32" font-family="Arial,sans-serif"><text x="65" y="65" font-size="17" letter-spacing="3">BUILD · ADAPT · CREATE</text><text x="850" y="205" font-size="15">More than one possibility.</text><text x="65" y="570" font-size="32">Building Without Words</text><text x="65" y="600" font-size="15">Original conceptual illustration · Rob Perry</text></g></svg>`;
writeFileSync('public/portfolio/building-without-words.svg', svg);
await sharp(Buffer.from(svg))
  .png()
  .toFile('public/portfolio/building-without-words.png');
