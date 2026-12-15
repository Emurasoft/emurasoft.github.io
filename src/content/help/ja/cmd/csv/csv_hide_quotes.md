# \[一時的に引用符を非表示\] コマンド

## 概要

一時的に現在のCSV文書を引用符やエスケープ文字を使用しないで表示します。

## 説明

現在のCSV文書を一時的に引用符やエスケープ文字を使用しないで表示するかどうかを切り替えます。

## 実行方法

- 既定のメニュー: \[CSV\] - \[一時的に引用符を非表示\]
- [すべてのコマンド](../../glossary/allcommands): \[CSV\] - \[一時的に引用符を非表示\]
- ツール バー: ![一時的に引用符を非表示](../../images/csv_hide_quotes.webp)
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_CSV_HIDE_QUOTES (4067)
```

## マクロ

### \[JavaScript\]

```javascript
document.HideQuotes = !document.HideQuotes;
```

### \[VBScript\]

```vbscript
document.HideQuotes = Not document.HideQuotes
```
