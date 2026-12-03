import type {
  Rule,
} from "eslint";

const noComments: Rule.RuleModule = {
  create(context) {
    return {
      Program() {
        for (const comment of
          context.sourceCode.getAllComments()) {
          if (!comment.loc) {
            continue;
          }
          context.report({
            loc: comment.loc,
            message: "Remove this comment.",
          });
        }
      },
    };
  },
};

export default noComments;
