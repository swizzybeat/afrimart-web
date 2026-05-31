const eslintConfig = [
  {
    rules: {
      "no-unused-vars": "warn",
      "no-console": "warn"
    }
  },
  {
    ignores: [".next/*", "out/*", "build/*", "next-env.d.ts", "node_modules/*"]
  }
];

export default eslintConfig;
