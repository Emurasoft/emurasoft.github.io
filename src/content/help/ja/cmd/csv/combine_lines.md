# \[行を結合\] コマンド

## 概要

CSV文書の上下隣の重複したセルを結合します。

## 説明

このコマンドを実行すると、 [\[行を結合\] ダイアログ ボックス](../../dlg/combine_lines/index) が表示され、上下隣の重複したセルを結合します。このコマンドは、フィルターなどで行が非表示になっている時は使用できません。

## 実行方法

- 既定のメニュー: \[CSV\] - \[高度\] - \[行を結合\]
- [すべてのコマンド](../../glossary/allcommands): \[CSV\] - \[高度\] - \[行を結合\]
- ツール バー: ![列/セパレーター ボタン](../../images/columns_separators.webp) \+ \[行を結合\]
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_COMBINE_LINES (4060)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4060);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4060
```
