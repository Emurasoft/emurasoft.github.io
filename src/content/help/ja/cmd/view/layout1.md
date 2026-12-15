# \[レイアウト\] コマンド

## 概要

このレイアウトのオンとオフを切り替えます。

## 説明

このレイアウトのオンとオフを切り替えます (複数項目)。

## 実行方法

- 既定のメニュー: \[表示\] \- \[レイアウト\] \- (レイアウト)
- [すべてのコマンド](../../glossary/allcommands): \[表示\] \- \[レイアウト\] \- (レイアウト)
- ツール バー: ![レイアウト](../../images/full_screen.webp)
- ステータス バー: なし
- 既定のショートカット: F11
- 既定のショートカット (Mac): ⌃⌘L, F11

## プラグイン コマンド ID

```
From EEID_LAYOUT1 through EEID_LAYOUT1 + 15 (from 22592 through 22592 + 15)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22592 + i);  // i は 0 から 15 までの整数
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22592 + i  ' i は 0 から 15 までの整数
```
