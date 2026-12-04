# \[元に戻す\] コマンド

## 概要

直前の操作を元に戻します。

## 説明

直前に行った操作を元に戻します。このコマンドを続けると、さらに以前に行った操作を元に戻すことができます。 [\[カスタマイズ\] ダイアログ ボックス](../../dlg/customize/index) の [\[高度\] ページ](../../dlg/customize/advanced/index) の **\[文字単位で元に戻す**
**(EmEditorを再起動する必要あり)\]** チェック ボックスがチェックされていると、文字列の挿入を元に戻す場合、1 文字単位で元に戻します。

## 実行方法

- 既定のメニュー: \[編集\] \- \[元に戻す\]
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[元に戻す\]
- ツール バー: ![元に戻すボタン](../../images/editundo.webp)
- ステータス バー: なし
- 既定のショートカット: Ctrl+Z または Alt+Backspace

## プラグイン コマンド ID

```
EEID_EDIT_UNDO (4124)
```

## マクロ

### \[JavaScript\]

```javascript
document.Undo();
```

### \[VBScript\]

```vbscript
document.Undo
```
