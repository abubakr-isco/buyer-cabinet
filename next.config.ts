import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Полностью статический сайт: `next build` кладёт готовый HTML/CSS/JS в out/.
  output: "export",
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
