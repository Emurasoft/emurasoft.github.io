# \[行の2重化\] コマンド

## 概要

カーソルのある論理行全体を 2 重化します。

## 説明

カーソルのある論理行のコピーを作成し、その行の下に挿入します。選択範囲がある場合は、選択範囲内のすべての論理行を選択範囲の下に 2 重化します。CSV モードでセルが選択されている場合は、選択されたセルの行を 2 重化します。

## 実行方法

- 既定のメニュー: \[挿入\] \- \[行の2重化\]
- [すべてのコマンド](../../glossary/allcommands): \[挿入\] \- \[行の2重化\]
- ツール バー: ![行の2重化](../../images/duplicateline.webp)
- ステータス バー: なし
- 既定のショートカット: Ctrl+Shift+Y
- 既定のショートカット (Mac): ⌥⇧⌘↓

## プラグイン コマンド ID

```
EEID_DUPLICATE_LINE (4328)
```

## マクロ

### \[JavaScript\]

```javascript
document.selection.DuplicateLine();
```

### \[VBScript\]

```vbscript
document.selection.DuplicateLine
```
