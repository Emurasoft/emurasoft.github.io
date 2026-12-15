# \[番号\] コマンド

## 概要

カーソル位置または箱型選択位置に番号を挿入します。

## 説明

カーソル位置、選択範囲の各行、複数選択の各選択範囲、または CSV モードで選択されたセルに番号を挿入します。このコマンドを実行すると、 [\[番号の挿入\] ダイアログ ボックス](../../dlg/insert_numbering/index) が表示され、挿入する番号を指定することができます。

## 実行方法

- 既定のメニュー: \[挿入\] \- \[番号\]
- [すべてのコマンド](../../glossary/allcommands): \[挿入\] \- \[番号\]
- ツール バー: ![番号](../../images/numbering.webp)
- ステータス バー: なし
- 既定のショートカット: ALT+N
- 既定のショートカット (Mac): ⌥⌘N

## プラグイン コマンド ID

```
EEID_NUMBERING (4558)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4558);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4558
```
