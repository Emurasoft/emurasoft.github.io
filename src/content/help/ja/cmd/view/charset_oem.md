# \[OEM/DOSフォントで表示\] コマンド

## 概要

OEM/DOSフォントで表示します。

## 説明

フォント分類から、OEM/DOSフォントを選択して表示します。各フォント分類で使用するフォントは、 [\[フォントの設定\] ダイアログ ボックス](../../dlg/properties/font/index) で設定しておきます。フォントの分類を変更してもファイルを開く時のエンコードを変更することはできません。エンコードを変更して読み直したい場合は、 [\[設定されたエンコードで読み直し\] コマンド](../file/file_reload_defined) を選択します。

## 実行方法

- 既定のメニュー: \[表示\] \- \[フォント分類\] \- \[OEM/DOS\]
- [すべてのコマンド](../../glossary/allcommands): \[表示\] \- \[フォント\]  \- \[フォント分類\] \- \[OEM/DOS\]
- ツール バー: ![OEM/DOSフォントで表示](../../images/fontpopup.webp) (右端の矢印部分) \-
\[フォント分類\] \- \[OEM/DOS\]
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_CHARSET_OEM (8719)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(8719);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 8719
```
