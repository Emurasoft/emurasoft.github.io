# \[フォント (ポップアップ メニュー)\] コマンド

## 概要

ポップアップ メニューを表示してフォントを選択します。

## 説明

このコマンドを実行すると、ポップアップ メニューを表示します。ポップアップ メニューでは、 [\[最近使ったフォント\] コマンド](mru_font1)、 [\[大きいフォント サイズ\]](increase_font_size)、 [\[小さいフォント サイズ\]](decrease_font_size)、 [\[フォント サイズをリセット\]](reset_font_size)、 [\[現在のフォント サイズを既定に設定\]](set_default_font_size) コマンド、\[フォント分類\] サブメニュー、 [\[フォントの設定\] コマンド](font)、 [\[DirectWriteを使用\] コマンド](use_directwrite) を選択することができます。

## 実行方法

- 既定のメニュー: なし
- [すべてのコマンド](../../glossary/allcommands): \[表示\] \- \[フォント\] \- \[フォントの設定 (ポップアップ メニュー) (P)\]
- ツール バー: ![フォント](../../images/fontpopup.webp) (右側の矢印の部分)
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_FONT_POPUP (4282)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4282);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4282
```
