# \[選択範囲を対応するタグへ\] コマンド

## 概要

選択範囲を対応するタグへ移動します。

## 説明

カーソル位置に XML または XHTML 文書のタグが存在する場合、選択範囲をそれに対応するタグへ移動します。

## 実行方法

- 既定のメニュー: \[検索\] \- \[現在のタグを選択\]
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[選択範囲の変更\] \- \[選択範囲を対応するタグへ\]
- ツール バー: なし
- ステータス バー: なし
- 既定のショートカット: Ctrl+Shift+.

## プラグイン コマンド ID

```
EEID_SHIFT_NEXT_TAG (4602)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4602);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4602
```
