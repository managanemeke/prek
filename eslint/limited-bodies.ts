import type {
  Rule,
} from "eslint";
import type {
  BlockStatement,
} from "estree";

const rule: Rule.RuleModule = {
  create(context) {
    return {
      ":function > BlockStatement.body"(
        body: BlockStatement,
      ) {
        const lines = 0;
        const limit = 13;
        if (lines > limit) {
          const message = `${lines} lines exceed ${limit}.`;
          context.report({ node: body, message });
        }
      },
    };
  },
};

export default rule;
