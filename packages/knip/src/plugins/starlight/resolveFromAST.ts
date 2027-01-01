import type { ResolveFromAST } from '../../types/config.ts';
import { findImportedCallArg, getPropertyValues } from '../../typescript/ast-helpers.ts';
import { type Input, toEntryPath } from '../../util/input.ts';

export const resolveFromAST: ResolveFromAST = (program, options) => {
  const starlightConfig = findImportedCallArg(program, '@astrojs/starlight');
  if (!starlightConfig) return [];

  const inputs: Input[] = [];
  for (const name of ['components', 'customCss', 'routeMiddleware']) {
    for (const id of getPropertyValues(starlightConfig, name)) {
      inputs.push(toEntryPath(id, { dir: options.cwd, production: true }));
    }
  }
  return inputs;
};
