# \[インデント\] コマンド

## 概要

選択範囲の行インデントを増やします。

## 説明

選択範囲の行の最初にタブ文字を挿入して行インデントを増やします。改行コードを含む複数行が選択されている場合の [\[タブ挿入/インデント\] コマンド](../edit/tab) と同等です。

## 実行方法

- 既定のメニュー: \[変換\] \- \[インデント\]
- [すべてのコマンド](../../glossary/allcommands): \[変換\] \- \[インデント\]
- ツール バー: ![インデント](../../images/indent.webp)
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_INDENT (4358)
```

## マクロ

### \[JavaScript\]

```javascript
document.selection.Indent();
```

### \[VBScript\]

```vbscript
document.selection.Indent
```
