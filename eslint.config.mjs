import tseslint from "typescript-eslint";
import next from "eslint-config-next/core-web-vitals";

export default [
  { ignores: ["**/.next/**", "**/dist/**", "**/next-env.d.ts"] },
  ...tseslint.configs.recommended,
  ...next,
  { settings: { next: { rootDir: "apps/ui/" } } },
];
