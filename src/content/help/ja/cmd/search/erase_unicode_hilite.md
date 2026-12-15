# \[Unicode文字の強調を解除\] コマンド

## 概要

選択したエンコードに変換できないUnicode文字の強調表示を解除します。

## 説明

[\[次の警告すべき/Unicode文字を検索\] コマンド](find_next_unicode)、 [\[前の警告すべき/Unicode文字を検索\] コマンド](find_prev_unicode)、またはキャンセルされた保存でチェックされたエンコードに変換できないUnicode文字の強調表示を解除します。このコマンドは、ファイルの保存に使用するエンコードを変更しません。また、警告すべき文字の強調表示は解除しません。

## 実行方法

- 既定のメニュー: \[検索\] \- \[Unicode文字の強調を解除\]
- [すべてのコマンド](../../glossary/allcommands): \[検索\] \- \[Unicode\] \- \[Unicode文字の強調を解除\]
- ツール バー: なし
- ステータス バー: なし
- 既定のショートカット: Alt+F9
- 既定のショートカット (Mac): ⌥F9

## プラグイン コマンド ID

```
EEID_ERASE_UNICODE_HILITE (4377)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4377);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4377
```
