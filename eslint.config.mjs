import stylistic from "@stylistic/eslint-plugin";
import parser from "@typescript-eslint/parser";
import noComments from "./eslint/no-comments.ts";

const onePerLine = {
  singleLine: { maxItems: 0 },
  multiLine: { minItems: 1 },
};

export default [{
  files: ["**/*.ts", "**/*.tsx"],
  languageOptions: { parser },
  linterOptions: { noInlineConfig: true },
  plugins: {
    "@stylistic": stylistic,
    local: { rules: { "no-comments": noComments } },
  },
  rules: {
    "local/no-comments": "error",
    curly: ["error", "all"],
    "@stylistic/padding-line-between-statements": [
      "error",
      { blankLine: "always", prev: "import", next: "*" },
      { blankLine: "any", prev: "import", next: "import" },
    ],
    "@stylistic/list-style": ["error", {
      overrides: {
        "{}": "off",
        "[]": "off",
        "()": "off",
        "<>": "off",
        ImportDeclaration: onePerLine,
      },
    }],
  },
}];
