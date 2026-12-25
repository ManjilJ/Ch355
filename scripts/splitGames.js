// scripts/splitGames.js
// Usage: node scripts/splitGames.js [inputPath] [outDir]
const fs = require("fs");
const path = require("path");

const CHUNK_SIZE = 25;
const inputPath = path.resolve(process.argv[2] || "src/chessGames.json");
const outDir = path.resolve(process.argv[3] || "public/games");

const raw = fs.readFileSync(inputPath, "utf8");
const games = JSON.parse(raw);

if (!Array.isArray(games)) {
  throw new Error("Expected chessGames.json to be a JSON array.");
}

fs.mkdirSync(outDir, { recursive: true });

// Remove stale chunk_*.json files from previous runs
for (const file of fs.readdirSync(outDir)) {
  if (/^chunk_\d+_\d+\.json$/.test(file)) {
    fs.unlinkSync(path.join(outDir, file));
  }
}

const index = [];

for (let i = 0; i < games.length; i += CHUNK_SIZE) {
  const chunkGames = games.slice(i, i + CHUNK_SIZE);
  const start = i + 1;
  const end = i + chunkGames.length;
  const chunkFile = `chunk_${start}_${end}.json`;

  fs.writeFileSync(
    path.join(outDir, chunkFile),
    JSON.stringify(chunkGames)
  );

  for (const g of chunkGames) {
    index.push({
      Id: Number(g.chsGm?.Id),
      GName: g.chsGm?.GName || `Game ${g.chsGm?.Id}`,
      PauseFor: Number(g.chsGm?.PauseFor) || 2222,
      moveCount: Array.isArray(g.moves) ? g.moves.length : 0,
      chunk: chunkFile,
    });
  }
}

fs.writeFileSync(path.join(outDir, "index.json"), JSON.stringify(index));
console.log(
  `Split ${games.length} games into ${Math.ceil(games.length / CHUNK_SIZE)} chunks in ${outDir}`
);