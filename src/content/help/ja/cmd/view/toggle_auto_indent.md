# \[自動インデント\] コマンド

## 概要

自動インデントを有効にします。

## 説明

自動インデントの有効と無効を切り替えます。自動インデントが有効な場合、改行すると、改行の直前の行と同じインデントが自動的に挿入されます。

## 実行方法

- 既定のメニュー: \[表示\] \- \[タブ/インデント\] \- \[自動インデント\]
- [すべてのコマンド](../../glossary/allcommands): \[表示\] \- \[タブ/インデント\] \- \[自動インデント\]
- ツール バー: ![自動インデント](../../images/auto_indent24x16.webp)
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_TOGGLE_AUTO_INDENT (4540)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4540);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4540
```
