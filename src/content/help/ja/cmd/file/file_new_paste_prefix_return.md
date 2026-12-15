# \[新規作成して引用と改行コード付き貼り付け\] コマンド

## 概要

新規にファイルを作成して、各行の先頭に引用マークを付け、折り返し位置に改行コードを挿入してクリップボードの内容を貼り付けます。

## 説明

このコマンドは、 [\[Textを新規作成\] コマンド](file_new) の実行後に
[\[引用と改行コード付き貼り付け\] コマンド](../edit/paste_prefix_return) を実行した場合と同等です。

## 実行方法

- 既定のメニュー: なし
- [すべてのコマンド](../../glossary/allcommands): \[ファイル\] \- \[新規作成\]\-
\[新規作成して引用と改行コード付き貼り付け\]
- ツール バー: なし
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_NEW_PASTE_PREFIX_RETURN (4272)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4272);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4272
```
