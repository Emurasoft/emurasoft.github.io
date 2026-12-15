# \[ツール バーの表示/非表示を切り替え\] コマンド

## 概要

指定するツール バーの表示/非表示を切り替えます (複数項目)。

## 説明

指定するツール バーの表示/非表示を切り替えます (複数項目)。

## 実行方法

- 既定のメニュー: \[表示\] \- \[ツール バー\]
- [すべてのコマンド](../../glossary/allcommands): \[表示\] \- \[ツール バー\]
- ツール バー: なし
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
From EEID_TOOLBAR1 through EEID_TOOLBAR1 + 255 (from 22976 through 22976 + 255)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22976 + i);  // i は 0 から 255 までの整数
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22976 + i  ' i は 0 から 255 までの整数
```
