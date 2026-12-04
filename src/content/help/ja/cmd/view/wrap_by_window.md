# \[ウィンドウの右端で折り返し\] コマンド

## 概要

行をウィンドウの右端で折り返します。

## 説明

行をウィンドウの右端で折り返します。このコマンドは、現在の設定のプロパティの
[\[基本\] ページ](../../dlg/properties/general/index) で、 \[折り返し方法\]
ドロップダウン リスト ボックスから \[ウィンドウの右端で折り返し\] を選択することと等価です。

## 実行方法

- 既定のメニュー: \[表示\] \- \[ウィンドウの右端で折り返し\]
- [すべてのコマンド](../../glossary/allcommands): \[表示\] \- \[ウィンドウの右端で折り返し\]
- ツール バー: ![ウィンドウの右端で折り返し](../../images/wrapbywindow.webp)
- ステータス バー: なし
- 既定のショートカット: Ctrl+3

## プラグイン コマンド ID

```
EEID_WRAP_BY_WINDOW (4210)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4210);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4210
```
