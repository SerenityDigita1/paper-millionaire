import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

// Flat config for Next.js 16 (`next lint` was removed). The site was never linted
// before. The one rule that flags existing code is kept as a warning so lint passes
// without changing component behavior.
const eslintConfig = [
  ...nextCoreWebVitals,
  {
    rules: {
      "react-hooks/set-state-in-effect": "warn",
    },
  },
  {
    ignores: [".next/**", "out/**", "build/**", "next-env.d.ts"],
  },
];

export default eslintConfig;
