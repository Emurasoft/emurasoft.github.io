# \[タブの代わりに空白を挿入\] コマンド

## 概要

タブの代わりに空白を挿入します。

## 説明

Tab キーを押した時に、インデントとしてタブ文字の代わりに空白を挿入します。.editorconfig ファイルで文書の `indent_style` が指定されている場合、このコマンドは利用できません。

## 実行方法

- 既定のメニュー: \[表示\] \- \[タブ/インデント\] \- \[タブの代わりに空白を挿入\]
- [すべてのコマンド](../../glossary/allcommands): \[表示\] \- \[タブ/インデント\] \- \[タブの代わりに空白を挿入\]
- ツール バー: ![タブの代わりに空白を挿入](../../images/space_tab24x16.webp)
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_TOGGLE_SPACES_TAB (4541)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4541);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4541
```
