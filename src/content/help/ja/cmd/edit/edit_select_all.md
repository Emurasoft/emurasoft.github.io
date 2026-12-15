# \[すべて選択\] コマンド

## 概要

ファイル全体を選択します。

## 説明

開いている文書全体を選択します。CSV 文書のセル選択モードでは、すべてのセルを選択します。ヘディング行またはヘディング列が設定されている場合、1 回目の \[すべて選択\] ではそれらを除いて選択し、2 回目の \[すべて選択\] でそれらも選択します。

## 実行方法

- 既定のメニュー: \[編集\] \- \[すべて選択\]
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[選択範囲の変更\] \- \[すべて選択\]
- ツール バー: ![すべて選択](../../images/edit_select_all.webp)
- ステータス バー: なし
- 既定のショートカット: Ctrl+A
- 既定のショートカット (Mac): ⌘A

## プラグイン コマンド ID

```
EEID_EDIT_SELECT_ALL (4136)
```

## マクロ

### \[JavaScript\]

```javascript
document.selection.SelectAll();
```

### \[VBScript\]

```vbscript
document.selection.SelectAll
```
