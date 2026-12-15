# \[Markdown/HTML プレビュー\] コマンド

## 概要

現在の文書の Markdown/HTML プレビューを表示します。

## 説明

現在の文書の Markdown/HTML プレビューの表示/非表示を切り替えます。このコマンドは [\[Web プレビュー\] プラグイン](../../howto/plugin/plugin_webpreview) を使用するため、プラグインがインストールされていない場合は使用できません。

## 実行方法

- 既定のメニュー: \[編集\] \- \[Markdown/HTML\] \- \[プレビュー\]
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[Markdown/HTML\] \- \[プレビュー\]
- ツール バー: ![Markdown/HTML プレビュー](../../images/plugin_webpreview.webp)
- ステータス バー: なし
- 既定のショートカット: なし
- 既定のショートカット (Mac): ⌥⌘P

## プラグイン コマンド ID

```
EEID_MARKDOWN_PREVIEW (23275)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23275);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23275
```
