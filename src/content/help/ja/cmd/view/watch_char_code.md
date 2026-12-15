# \[文字コード値\] コマンド

## 概要

カーソル位置の文字コード値を表示します。

## 説明

このコマンドを実行すると、 [\[文字コード値\] ダイアログ ボックス](../../dlg/character_code_value_dialog/index) を表示して、カーソル位置にある文字の Unicode 値、エンコードでの値、Unicode 名を表示します。

## 実行方法

- 既定のメニュー: \[表示\] \- \[文字コード値\]
- [すべてのコマンド](../../glossary/allcommands): \[表示\] \- \[文字コード値\]
- ツール バー: ![文字コード値](../../images/watch_char_code.webp)
- ステータス バー: なし
- 既定のショートカット: Ctrl+I
- 既定のショートカット (Mac): ⌘I

## プラグイン コマンド ID

```
EEID_WATCH_CHAR_CODE (4213)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4213);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4213
```
