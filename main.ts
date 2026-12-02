import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  "Penguin, your iceberg is melting — buy my ice, the crunchiest cubes in Antarctica, and keep your feet frosty while your neighbors slide with envy!";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
