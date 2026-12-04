# \[ジャンプ\] コマンド

## 概要

指定行へジャンプします。

## 説明

指定行へジャンプします。このコマンドを実行すると、 [\[ジャンプ\] ダイアログ ボックス](../../dlg/jump/index) が表示されます。ここで、ジャンプ先の行番号を指定すると、その行にジャンプします。

## 実行方法

- 既定のメニュー: \[編集\] \- \[ジャンプ\]
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[高度な操作\] \- \[ジャンプ\]
- ツール バー: ![ジャンプ ボタン](../../images/jump.webp)
- ステータス バー: なし
- 既定のショートカット: Ctrl+G

## プラグイン コマンド ID

```
EEID_JUMP (4139)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4139);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4139
```
