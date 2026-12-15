# \[構文チェック\] コマンド

## 概要

現在の文書の構文チェックを行いエラーを表示します。

## 説明

現在の文書の構文チェックを行い、結果を構文チェッカーに表示します。このコマンドは、プロパティの [\[構文チェック\] ページ](../../dlg/properties/validation/index) で \[構文チェックを有効にする\] チェック ボックスがオンの場合にのみ使用できます。文書の種類が CSV の場合は、文書が CSV モードである必要があります。

## 実行方法

- 既定のメニュー: なし
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[構文チェック\]
- ツール バー: ![構文チェック](../../images/csv_validate.webp)
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_CSV_VALIDATE (3990)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3990);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3990
```
