# \[CR+LFで保存\] コマンド

## 概要

CR+LF (Windows 形式) で保存します。

## 説明

このコマンドを実行すると、文章のすべての行の改行コードを CR+LF (Windows)
に変更してから保存します。無題のファイルが存在する場合は、\[名前を付けて保存\] ダイアログ
ボックスが表示され、保存したいファイル名などを選択することができます。

## 実行方法

- 既定のメニュー: なし
- [すべてのコマンド](../../glossary/allcommands): \[ファイル\] \- \[保存\] \- \[改行コードを指定して保存\] \- \[CR+LFで保存\]
- ツール バー: なし
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_SAVE_AS_CRLF (4105)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4105);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4105
```
