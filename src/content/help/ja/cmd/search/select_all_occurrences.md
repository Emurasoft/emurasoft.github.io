# \[すべての文字列を選択\] コマンド

## 概要

指定するテキストをすべて選択します。

## 説明

現在の文書から、指定するテキストをすべて選択します。

## 実行方法

- 既定のメニュー: \[検索\] \- \[すべての文字列を選択\]
- [すべてのコマンド](../../glossary/allcommands): \[検索\] \- \[検索/置換\] \- \[すべての文字列を選択\]
- ツール バー: ![すべての文字列を選択](../../images/select_all_occurrences.webp)
- ステータス バー: なし
- 既定のショートカット: CTRL+Shift+A
- 既定のショートカット (Mac): ⇧⌘A

## プラグイン コマンド ID

```
EEID_SELECT_ALL_OCCURRENCES (4603)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4603);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4603
```
