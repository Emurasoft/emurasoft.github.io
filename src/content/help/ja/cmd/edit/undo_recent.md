# \[最近を元に戻す (複数項目)\] コマンド

## 概要

指定する動作まで元に戻します。

## 説明

指定する動作まで元に戻します。

## 実行方法

- 既定のメニュー: なし
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[元に戻す\] \- \[最近を元に戻す (複数項目)\]
- ツール バー: ![元に戻す矢印](../../images/editundo.webp) (矢印の部分)
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_UNDO_RECENT から EEID_UNDO_RECENT + 63 まで (22848 から 22848 + 63 まで)
```

## マクロ

## \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22848 + i);  // i は 0 から 63 までの整数
```

## \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22848  ' i は 0 から 63 までの整数
```
