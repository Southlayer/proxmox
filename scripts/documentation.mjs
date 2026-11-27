import ts from "typescript-api";

/**
 * Checks whether a declaration is explicitly private/protected or a JS private field.
 * @param node - Compiler AST node.
 * @returns Whether public property documentation rules should skip it.
 */
function isPrivateMember(node) {
  const modifiers = ts.getCombinedModifierFlags(node);
  return (
    (modifiers & (ts.ModifierFlags.Private | ts.ModifierFlags.Protected)) !==
      0 ||
    (node.name !== undefined && ts.isPrivateIdentifier(node.name))
  );
}

/**
 * Identifies declarations that require their own JSDoc summary.
 * @param node - Compiler AST node.
 * @returns Whether declaration-level documentation is required.
 */
function requiresDocumentation(node) {
  if (
    ts.isFunctionDeclaration(node) ||
    ts.isMethodDeclaration(node) ||
    ts.isMethodSignature(node) ||
    ts.isConstructorDeclaration(node) ||
    ts.isGetAccessorDeclaration(node) ||
    ts.isSetAccessorDeclaration(node) ||
    ts.isClassDeclaration(node) ||
    ts.isInterfaceDeclaration(node) ||
    ts.isTypeAliasDeclaration(node) ||
    ts.isPropertySignature(node)
  ) {
    return true;
  }
  if (ts.isPropertyDeclaration(node)) {
    return !isPrivateMember(node);
  }
  if (ts.isParameter(node)) {
    return (
      ts.isParameterPropertyDeclaration(node, node.parent) &&
      !isPrivateMember(node)
    );
  }
  if (ts.isVariableDeclaration(node)) {
    const statement = node.parent.parent;
    const exported =
      ts.isVariableStatement(statement) &&
      (ts.getCombinedModifierFlags(statement) & ts.ModifierFlags.Export) !== 0;
    return (
      exported ||
      (node.initializer !== undefined &&
        (ts.isArrowFunction(node.initializer) ||
          ts.isFunctionExpression(node.initializer)))
    );
  }
  return false;
}

/**
 * Checks attached JSDoc summaries, including variable-statement comments.
 * @param node - Declaration requiring documentation.
 * @returns Whether a nonempty summary is present; a tag alone does not count.
 */
function hasDocumentation(node) {
  return ts.getJSDocCommentsAndTags(node).some((documentation) => {
    return (
      ts.isJSDoc(documentation) &&
      Boolean(ts.getTextOfJSDocComment(documentation.comment)?.trim())
    );
  });
}

/**
 * Reports missing declaration documentation and forbidden any types using the supported AST.
 * @param source - Source text; never executed.
 * @param filename - File label for diagnostics.
 * @returns Safe file/line diagnostics. This checks presence, not prose quality.
 */
export function checkDocumentation(source, filename = "source.ts") {
  const sourceFile = ts.createSourceFile(
    filename,
    source,
    ts.ScriptTarget.Latest,
    true,
  );
  const diagnostics = [];
  /** Visits each declaration once, preserving exact source line locations. */
  function visit(node) {
    const line =
      sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line +
      1;
    if (requiresDocumentation(node) && !hasDocumentation(node)) {
      diagnostics.push(
        `${filename}:${line}: missing JSDoc summary for ${ts.SyntaxKind[node.kind]}`,
      );
    }
    if (node.kind === ts.SyntaxKind.AnyKeyword) {
      diagnostics.push(`${filename}:${line}: explicit any is forbidden`);
    }
    ts.forEachChild(node, visit);
  }
  visit(sourceFile);
  return diagnostics;
}
