# \[高度に開く\] コマンド

## 概要

既存のファイルを高度なオプションで開きます。

## 説明

このコマンドを実行すると、 [\[高度に開く\] ダイアログ ボックス](../../dlg/advanced_open/index) が表示され、指定したバイト数ごとにファイルを改行で分割したり、複数のファイルを開く際に、開いた各文書に対してマクロを実行したりすることができます。

## 実行方法

- 既定のメニュー: \[ファイル\] \- \[高度に開く\]
- [すべてのコマンド](../../glossary/allcommands): \[ファイル\] \- \[開く\] \- \[高度に開く\]
- ツール バー: ![高度に開く](../../images/advanced_open.webp)
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_ADVANCED_OPEN (4051)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4051);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4051
```
