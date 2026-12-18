# \[ピボット解除\] コマンド

## 概要

CSVデータのピボットを解除して、列を行に変換します。

## 説明

このコマンドを実行すると、 [\[ピボット解除\] ダイアログ ボックス](../../dlg/unpivot/index) が表示され、CSVデータを平らにして行に変換します。このコマンドは、フィルターなどで行が非表示になっている時は使用できません。

## 実行方法

- 既定のメニュー: \[CSV\] - \[高度\] - \[ピボット解除\]
- [すべてのコマンド](../../glossary/allcommands): \[CSV\] - \[高度\] - \[ピボット解除\]
- ツール バー: ![ピボット解除ボタン](../../images/unpivot.webp)
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_UNPIVOT (4083)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4083);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4083
```
