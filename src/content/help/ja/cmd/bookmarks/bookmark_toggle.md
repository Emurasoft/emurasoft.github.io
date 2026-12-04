# \[ブックマークを設定/解除\] コマンド

## 概要

現在行のブックマークのオン/オフを切り替えます。

## 説明

現在行にブックマークが設定されていなければ設定し、設定されていれば解除します。

## 実行方法

- 既定のメニュー: \[ブックマーク\] \- \[ブックマークを設定/解除\]
- [すべてのコマンド](../../glossary/allcommands): \[ブックマーク\] \- \[ブックマークを設定/解除\]
- ツール バー: ![ブックマークの設定/解除](../../images/bookmarktoggle.webp)
- ステータス バー: なし
- 既定のショートカット: Ctrl+F2

## プラグイン コマンド ID

```
EEID_BOOKMARK_TOGGLE (4320)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4320);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4320
```
