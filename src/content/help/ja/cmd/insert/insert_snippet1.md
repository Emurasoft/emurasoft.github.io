# \[スニペットの挿入\] コマンド

## 概要

指定したスニペットをカーソル位置に挿入します (複数項目)。

## 説明

このコマンドは通常、複数のメニュー項目から成り立っています。このコマンドを実行すると、カーソル位置に指定したスニペットを挿入します。

## 実行方法

- 既定のメニュー: \[挿入\] \- (スニペットの挿入)
- [すべてのコマンド](../../glossary/allcommands): \[挿入\] \- \[スニペット\] \- (スニペットの挿入)
- ツール バー: なし
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
From EEID_INSERT_SNIPPET1 through EEID_INSERT_SNIPPET1 + 1023 (from 30208 through 30208 + 1023)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(30208 + i); // i は 0 から 1023 までの整数
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 30208 + i   ' i は 0 から 1023 までの整数
```
