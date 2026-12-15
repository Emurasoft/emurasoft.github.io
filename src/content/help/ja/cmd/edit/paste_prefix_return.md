# \[引用と改行コード付き貼り付け\] コマンド

## 概要

各行の先頭に引用マークを付け、折り返し位置に改行コードを挿入してクリップボードの内容を貼り付けます。

## 説明

カーソル位置にクリップボード内のテキストを、各行の行頭に引用マークを付けて貼り付けます。引用マークは、プロパティの [\[基本\] ページ](../../dlg/properties/general/index) の \[引用マーク\] テキスト ボックスで設定できます。また、折り返し位置に改行コードを挿入します。文書が折り返されていない場合は、改行コードを挿入せずに貼り付けます。通常、この操作の前に [\[コピー\] コマンド](edit_copy)、または [\[切り取り\] コマンド](edit_cut) によってテキストをクリップボードに保存しておきます。プロパティの

[\[基本\] ページ](../../dlg/properties/general/index) で、 \[常にシステム既定エンコードで貼り付け\] チェック ボックスがチェックされている場合は、 [システム既定エンコード](../../glossary/systemdefaultencoding) で貼り付けを行います。チェックされていない場合は、Unicode
で貼り付けます。

## 実行方法

- 既定のメニュー: なし
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[貼り付け\] \- \[引用と改行コード付き貼り付け\]
- ツール バー: なし
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_PASTE_PREFIX_RETURN (4134)
```

## マクロ

### \[JavaScript\]

```javascript
document.selection.Paste(eeCopyQuotes | eeCopyNL);
```

### \[VBScript\]

```vbscript
document.selection.Paste eeCopyQuotes Or eeCopyNL
```
