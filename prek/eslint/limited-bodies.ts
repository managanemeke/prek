import type {
  Rule,
} from "eslint";
import type {
  BlockStatement,
} from "estree";

function length(body: BlockStatement) {
  const first = body.body[0]?.loc;
  const last = body.body[body.body.length - 1]?.loc;
  if (!first || !last) {
    return 0;
  }
  return last.end.line - first.start.line + 1;
}

const limit = 13;

const rule: Rule.RuleModule = {
  create(context) {
    return {
      ":function > BlockStatement.body"(
        body: BlockStatement,
      ) {
        const lines = length(body);
        if (lines > limit) {
          const message =
            `${lines} lines exceed ${limit}.`;
          context.report({ node: body, message });
        }
      },
    };
  },
};

export default rule;
