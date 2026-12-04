# \[前を検索\] コマンド

## 概要

前を検索します。

## 説明

前回検索した文字列を再び同一条件で上の方向に検索します。

## 実行方法

- 既定のメニュー: \[検索\] \- \[前を検索\]
- [すべてのコマンド](../../glossary/allcommands): \[検索\] \- \[検索/置換\] \- \[前を検索\]
- ツール バー:
![前を検索](../../images/editrepeatback.webp)
- ステータス バー: なし
- 既定のショートカット: Shift+F3

## プラグイン コマンド ID

```
EEID_EDIT_REPEAT_BACK (4203)
```

## マクロ

### \[JavaScript\]

```javascript
document.selection.FindRepeat(eeFindRepeatPrevious);
```

### \[VBScript\]

```vbscript
document.selection.FindRepeat eeFindRepeatPrevious
```
