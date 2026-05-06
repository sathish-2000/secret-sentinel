import * as vscode from "vscode";
import { scanDocument, ScanMatch } from "./scanner";

const DIAGNOSTIC_SOURCE = "Secret Sentinel";
const diagnosticCollection = vscode.languages.createDiagnosticCollection("secret-sentinel");

let statusBarItem: vscode.StatusBarItem;

export function activate(context: vscode.ExtensionContext) {
  statusBarItem = vscode.window.createStatusBarItem(
    vscode.StatusBarAlignment.Right,
    100
  );
  statusBarItem.command = "workbench.action.problems.focus";
  context.subscriptions.push(statusBarItem, diagnosticCollection);

  if (vscode.window.activeTextEditor) {
    scanEditor(vscode.window.activeTextEditor);
  }

  context.subscriptions.push(
    vscode.window.onDidChangeActiveTextEditor((editor) => {
      if (editor) {
        scanEditor(editor);
      } else {
        updateStatusBar(0);
      }
    }),
    vscode.workspace.onDidSaveTextDocument((doc) => {
      const editor = vscode.window.activeTextEditor;
      if (editor && editor.document === doc) {
        scanEditor(editor);
      }
    }),
    vscode.workspace.onDidOpenTextDocument((doc) => {
      const editor = vscode.window.visibleTextEditors.find(
        (e) => e.document === doc
      );
      if (editor) {
        scanEditor(editor);
      }
    }),
    vscode.workspace.onDidCloseTextDocument((doc) => {
      diagnosticCollection.delete(doc.uri);
    })
  );
}

function isIgnoredUri(uri: vscode.Uri): boolean {
  const path = uri.fsPath;
  return (
    path.includes("node_modules") ||
    path.includes(".git/")
  );
}

function scanEditor(editor: vscode.TextEditor) {
  const doc = editor.document;

  if (isIgnoredUri(doc.uri)) {
    diagnosticCollection.delete(doc.uri);
    updateStatusBar(0);
    return;
  }

  const text = doc.getText();
  const matches = scanDocument(text);
  const diagnostics = matches.map((m) => buildDiagnostic(doc, m));
  diagnosticCollection.set(doc.uri, diagnostics);
  updateStatusBar(diagnostics.length);
}

function buildDiagnostic(
  doc: vscode.TextDocument,
  match: ScanMatch
): vscode.Diagnostic {
  const range = new vscode.Range(
    match.line,
    match.startChar,
    match.line,
    match.endChar
  );
  const diag = new vscode.Diagnostic(
    range,
    `\u26A0\uFE0F Looks like a [${match.patternName}] \u2014 consider moving to .env`,
    vscode.DiagnosticSeverity.Warning
  );
  diag.source = DIAGNOSTIC_SOURCE;
  return diag;
}

function updateStatusBar(count: number) {
  if (count > 0) {
    statusBarItem.text = `\uD83D\uDD12 Sentinel: ${count} secret${count === 1 ? "" : "s"} found`;
    statusBarItem.backgroundColor = new vscode.ThemeColor(
      "statusBarItem.warningBackground"
    );
  } else {
    statusBarItem.text = `\uD83D\uDD12 Sentinel: Clean`;
    statusBarItem.backgroundColor = undefined;
  }
  statusBarItem.show();
}

export function deactivate() {
  diagnosticCollection.dispose();
  statusBarItem.dispose();
}
