# \[辞書\] コマンド

## 概要

スペル チェックにこの辞書を選択します (複数項目)。

## 説明

スペル チェックにこの辞書を選択します。

## 実行方法

- 既定のメニュー: \[編集\] \- \[スペル チェック\] \- \[辞書\] \- (辞書)
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[スペル チェック\] \- \[辞書\] \- (辞書)
- ツール バー: なし
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
From EEID_SELECT_DICTIONARY through EEID_SELECT_DICTIONARY + 255 (from 22016 through 22016 + 255)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22016 + i);  // i は 0 から 255 までの整数
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22016 + i  ' i は 0 から 255 までの整数
```
