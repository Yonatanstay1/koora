// Finds every visible text in the source (JSX text, strings, template pieces) so it can be translated.
import ts from "typescript";
export const norm = (s) => s.replace(/\s+/g, " ").trim();
const SKIP_ATTR = new Set(["className", "href", "src", "id", "key", "type", "name", "rel", "target", "sizes", "d", "viewBox", "fill", "stroke", "autoComplete", "role", "strokeWidth", "style", "as", "hrefLang", "lang", "loading", "poster", "inputMode", "xmlns", "data-reveal"]);
export function texts(file, code) {
  const sf = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const out = [];
  const visit = (n, attr) => {
    if (ts.isImportDeclaration(n) || ts.isTypeNode(n) || ts.isInterfaceDeclaration(n)) return;
    if (ts.isJsxAttribute(n)) attr = n.name.getText(sf);
    if (attr && SKIP_ATTR.has(attr)) return;
    if (ts.isJsxText(n)) { if (/[A-Za-z]/.test(n.text)) out.push({ kind: "jsx", s: n.getFullStart(), e: n.end, raw: n.text }); }
    else if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) {
      if (/[A-Za-z]/.test(n.text)) out.push({ kind: attr && ts.isJsxAttribute(n.parent) ? "attr" : "str", s: n.getStart(sf), e: n.end, raw: n.text, prop: ts.isPropertyAssignment(n.parent) && n.parent.name === n });
    } else if (n.kind === ts.SyntaxKind.TemplateHead || n.kind === ts.SyntaxKind.TemplateMiddle || n.kind === ts.SyntaxKind.TemplateTail) {
      if (/[A-Za-z]/.test(n.text)) out.push({ kind: "tpl", s: n.getStart(sf), e: n.end, raw: n.text, node: n.kind });
    }
    ts.forEachChild(n, (c) => visit(c, attr));
  };
  visit(sf);
  return out.filter((t) => !t.prop);
}
