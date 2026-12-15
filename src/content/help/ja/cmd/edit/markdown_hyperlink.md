# \[ハイパーリンク\] コマンド

## 概要

ハイパーリンクを挿入します。

## 説明

[\[場所の選択\] ダイアログ ボックス](../../dlg/select_location/index) を表示し、指定した場所へのハイパーリンクを挿入します。テキストが選択されている場合は、選択テキストがリンク テキストになります。

HTML 文書では、Markdown 構文の代わりに HTML タグを挿入します。このコマンドは、書き換え禁止の文書では使用できません。

## 実行方法

- 既定のメニュー: \[編集\] \- \[Markdown/HTML\] \- \[ハイパーリンク\]
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[Markdown/HTML\] \- \[ハイパーリンク\]
- ツール バー: ![ハイパーリンク ボタン](../../images/hyperlink.webp)
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_MARKDOWN_HYPERLINK (23271)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23271);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23271
```
