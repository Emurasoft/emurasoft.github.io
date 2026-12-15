# \[単語の削除\] コマンド

## 概要

カーソル位置の単語を削除します。

## 説明

カーソル位置の単語を、その後に続く空白も含めて削除します。カーソル位置にテキストが存在しない場合は、空白を削除します。テキストが選択されている場合は、選択範囲を削除します。

## 実行方法

- 既定のメニュー: なし
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[削除\] \- \[単語の削除\]
- ツール バー: なし
- ステータス バー: なし
- 既定のショートカット: Ctrl+Shift+Delete
- 既定のショートカット (Mac): ⌥⇧⌦

## プラグイン コマンド ID

```
EEID_DELETE_WORD (4194)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4194);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4194
```
