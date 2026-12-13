const vscode = require('vscode');
const fs = require('fs');
const path = require('path');

function activate(context) {

	const disposable = vscode.commands.registerCommand('matrixTheme.showRain', () => {
		const panel = vscode.webview.createWebviewPanel(
			"matrixRainView",
			"Matrix Rain",
			vscode.ViewColumn.One,
			{
				enableScripts: true,
				retainContextWhenHidden: true
			}
		);

		const htmlPath = vscode.Uri.file(
			path.join(context.extensionPath, "index.html")
		);
		panel.webview.html = fs.readFileSync(htmlPath.fsPath, "utf-8");

		panel.onDidDispose(() => {
			panel = null;
		});

		panel.webview.onDidReceiveMessage(
			message => {
				switch (message.command) {
					case "updateSize":
						panel.webview.postMessage({
							command: "resize",
							width: message.width,
							height: message.height
						});
				}
			},
			null,
			context.subscriptions
		);
	});

	context.subscriptions.push(disposable);
}
exports.activate = activate;
function deactivate() {}