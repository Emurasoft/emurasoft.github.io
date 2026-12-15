# \[すべての書式をクリア\] コマンド

## 概要

選択テキストから太字、斜体、コードの書式を削除します。

## 説明

選択テキストから太字、斜体、コードの書式を削除します。このコマンドは、テキストが選択されている場合にのみ使用できます。

HTML 文書では、Markdown 構文の代わりに HTML タグを挿入します。このコマンドは、書き換え禁止の文書では使用できません。

## 実行方法

- 既定のメニュー: \[編集\] \- \[Markdown/HTML\] \- \[すべての書式をクリア\]
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[Markdown/HTML\] \- \[すべての書式をクリア\]
- ツール バー: ![すべての書式をクリア](../../images/markdown_clear.webp)
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_MARKDOWN_CLEAR (23276)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23276);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23276
```
