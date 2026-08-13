import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Evita que o Turbopack confunda a raiz do projeto com um package.json/
  // package-lock.json soltos em C:\Users\Lucas Neves (fora deste repositório).
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
