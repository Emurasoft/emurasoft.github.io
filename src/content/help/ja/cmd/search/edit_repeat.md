# \[次を検索\] コマンド

## 概要

次を検索します。

## 説明

前回検索した文字列を再び同一条件で下の方向に検索します。

## 実行方法

- 既定のメニュー: \[検索\] \- \[次を検索\]
- [すべてのコマンド](../../glossary/allcommands): \[検索\] \- \[検索/置換\] \- \[次を検索\]
- ツール バー: ![次を検索](../../images/editrepeat.webp)
- ステータス バー: なし
- 既定のショートカット: F3

## プラグイン コマンド ID

```
EEID_EDIT_REPEAT (4202)
```

## マクロ

### \[JavaScript\]

```javascript
document.selection.FindRepeat(eeFindRepeatNext);
```

### \[VBScript\]

```vbscript
document.selection.FindRepeat eeFindRepeatNext
```
