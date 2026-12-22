// @ts-check Let TS check this config file

import zotero from "@zotero-plugin/eslint-config";

export default [
  {
    ignores: ["packages/**"],
  },
  ...zotero({
    overrides: [
      {
        files: ["**/*.ts"],
        rules: {
          // We disable this rule here because the template
          // contains some unused examples and variables
          "@typescript-eslint/no-unused-vars": "off",
        },
      },
    ],
  }),
  {
    files: ["scripts/**/*.js"],
    languageOptions: {
      globals: {
        console: "readonly",
        process: "readonly",
      },
    },
  },
  {
    files: ["addon/content/preferences.js"],
    languageOptions: {
      globals: {
        document: "readonly",
        window: "readonly",
        Zotero: "readonly",
      },
    },
  },
];
