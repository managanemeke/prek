import type {
  Rule,
} from "eslint";

const rule: Rule.RuleModule = {
  create(context) {
    const comments =
      context.sourceCode.getAllComments();
    for (const comment of comments) {
      if (comment.loc) {
        context.report({
          loc: comment.loc,
          message: "Remove this comment.",
        });
      }
    }
    return {};
  },
};

export default rule;
