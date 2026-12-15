# \[ハイパーリンクの削除\] コマンド

## 概要

ハイパーリンクを削除します。

## 説明

選択範囲のハイパーリンクを削除し、リンク テキストは残します。このコマンドは、テキストが選択されている場合にのみ使用できます。

HTML 文書では、Markdown 構文の代わりに HTML タグを挿入します。このコマンドは、書き換え禁止の文書では使用できません。

## 実行方法

- 既定のメニュー: \[編集\] \- \[Markdown/HTML\] \- \[ハイパーリンクの削除\]
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[Markdown/HTML\] \- \[ハイパーリンクの削除\]
- ツール バー: ![ハイパーリンクの削除](../../images/remove_hyperlinks.webp)
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_MARKDOWN_REMOVE_HYPERLINKS (23272)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23272);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23272
```
