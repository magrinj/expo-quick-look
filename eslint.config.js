const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");
const prettierPlugin = require("eslint-plugin-prettier");
const prettierConfig = require("eslint-config-prettier");

module.exports = defineConfig([
  expoConfig,
  prettierConfig,
  {
    plugins: {
      prettier: prettierPlugin,
    },
    rules: {
      "prettier/prettier": "warn",
    },
  },
  {
    files: ["example/**/*.{ts,tsx}"],
    rules: {
      "@typescript-eslint/no-require-imports": "off",
      "import/no-unresolved": [
        "error",
        { ignore: ["^@magrinj/expo-quick-look"] },
      ],
    },
  },
  {
    ignores: [
      "build/**",
      "node_modules/**",
      ".expo/**",
      "ios/**",
      "android/**",
      "docs/**",
      "website/**",
      "example/*.js",
      "example/.expo/**",
      "example/ios/**",
      "example/android/**",
    ],
  },
]);
