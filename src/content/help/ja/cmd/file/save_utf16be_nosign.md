# \[UTF-16BE(BOMなし)で保存\] コマンド

## 概要

ファイルをUTF-16BE(BOMなし)で保存します。

## 説明

このコマンドを実行すると、現在の文書が無題でなければ、現在のファイル名のままで Unicode (UTF-16BE、BOMなし)
を使用して文書の変更を保存します。無題のファイルが存在する場合は、\[名前を付けて保存\] ダイアログ
ボックスが表示され、保存したいファイル名などを選択することができます。

## 実行方法

- 既定のメニュー: なし
- [すべてのコマンド](../../glossary/allcommands): \[ファイル\] \- \[保存\] \- \[エンコードを指定して保存\] \- \[UTF-16BE(BOMなし)で保存\]
- ツール バー: なし
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_SAVE_UTF16BE_NOSIGN (4486)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4486);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4486
```
