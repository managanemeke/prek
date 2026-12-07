import stylistic from "@stylistic/eslint-plugin";
import ts from "@typescript-eslint/eslint-plugin";
import parser from "@typescript-eslint/parser";
import unicorn from "eslint-plugin-unicorn";
import {
  limitedBodies,
  noComments,
} from "./eslint/index.ts";

const onePerLine = {
  singleLine: {
    maxItems: 0,
  },
  multiLine: {
    minItems: 1,
  },
};

export default [{
  files: [
    "**/*.ts",
    "**/*.tsx",
  ],
  languageOptions: {
    parser,
  },
  linterOptions: {
    noInlineConfig: true,
  },
  plugins: {
    "@stylistic": stylistic,
    "@typescript-eslint": ts,
    unicorn,
    local: {
      rules: {
        "limited-bodies": limitedBodies,
        "no-comments": noComments,
      },
    },
  },
  rules: {
    "@typescript-eslint/naming-convention": [
      "error", {
        selector: [
          "variable",
          "function",
          "class",
        ],
        format: null,
        custom: {
          regex: "^(?:[a-z]+|[A-Z][a-z]*|[A-Z]+)$",
          match: true,
        },
      },
    ],
    "local/limited-bodies": "error",
    "local/no-comments": "error",
    "unicorn/name-replacements": [
      "error",
      {
        checkFilenames: true,
        checkShorthandProperties: true,
        replacements: {
          props: false,
        },
      },
    ],
    curly: [
      "error",
      "all",
    ],
    "@stylistic/padding-line-between-statements": [
      "error",
      {
        blankLine: "always",
        prev: "import",
        next: "*",
      },
      {
        blankLine: "any",
        prev: "import",
        next: "import",
      },
    ],
    "@stylistic/list-style": [
      "error",
      {
        overrides: {
          "{}": "off",
          "[]": "off",
          "()": "off",
          "<>": "off",
          ImportDeclaration: onePerLine,
        },
      },
    ],
  },
}];
