# \[選択範囲を論理行の行末へ\] コマンド

## 概要

選択範囲を論理行の行末へ移動します。

## 説明

選択範囲を論理行の行末へ移動します。

## 実行方法

- 既定のメニュー: なし
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[選択範囲の変更\] \- \[選択範囲を論理行の行末へ\]
- ツール バー: なし
- ステータス バー: なし
- 既定のショートカット: Alt+Shift+End

## プラグイン コマンド ID

```
EEID_SHIFT_LOGICAL_END (4183)
```

## マクロ

### \[JavaScript\]

```javascript
document.selection.EndOfLine(true,eeLineLogical);
```

### \[VBScript\]

```vbscript
document.selection.EndOfLine(true,eeLineLogical);
```
