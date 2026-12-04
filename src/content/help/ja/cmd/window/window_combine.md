# \[タブを有効にする\] コマンド

## 概要

タブの有効と無効を切り替え、ウィンドウを結合したり切り離します。

## 説明

すべてのウィンドウが結合されていなければ結合し、結合していれば結合を解除します。すべてのウィンドウが結合されていると、ウィンドウを同じサイズと位置で表示し、Windows のタスク バーにはアイコンが 1 個だけ表示されます。ウィンドウが結合されている時だけタブが表示されます。

## 実行方法

- 既定のメニュー: \[ウィンドウ\] \- \[タブを有効にする\]
- [すべてのコマンド](../../glossary/allcommands): \[ウィンドウ\] \- \[タブを有効にする\]
- ツール バー: ![タブを有効にする](../../images/windowcombine.webp)
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_WINDOW_COMBINE (4342)
```

## マクロ

## \[JavaScript\]

```javascript
editor.EnableTab = !editor.EnableTab;
```

## \[VBScript\]

```vbscript
editor.EnableTab = Not editor.EnableTab
```
