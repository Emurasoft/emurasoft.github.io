# \[UTF-16BEで保存\] コマンド

## 概要

ファイルをUTF-16BEで保存します。

## 説明

このコマンドを実行すると、現在の文書が無題でなければ、現在のファイル名のままで Unicode (UTF-16BE)
を使用して文書の変更を保存します。無題のファイルが存在する場合は、\[名前を付けて保存\] ダイアログ
ボックスが表示され、保存したいファイル名などを選択することができます。

Unicode サイン (BOM) を付けるかどうかは、構成のプロパティの [\[保存時の詳細\] ダイアログ ボックス](../../dlg/properties/file/save_details/index) の \[Unicodeサイン(BOM)を付ける\] オプションに従います。明示的に指定するには、(BOM付き) または (BOMなし) のコマンドを使用します。

## 実行方法

- 既定のメニュー: なし
- [すべてのコマンド](../../glossary/allcommands): \[ファイル\] \- \[保存\] \- \[エンコードを指定して保存\] \- \[UTF-16BEで保存\]
- ツール バー: なし
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_FILE_SAVE_UNICODE_BIGENDIAN (4260)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4260);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4260
```
