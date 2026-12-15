# \[値をクリア (セル選択モードのみ)\] コマンド

## 概要

CSV文書の選択範囲の値をクリアします。

## 説明

選択されたセルの中身をクリアします。

## 実行方法

- 既定のメニュー: \[CSV\] - \[値をクリア\]
- [すべてのコマンド](../../glossary/allcommands): \[CSV\] - \[セル選択モードのみ\] - \[値をクリア\]
- ツール バー: ![列/セパレーター ボタン](../../images/columns_separators.webp) \+ \[値をクリア\]
- ステータス バー: なし
- 既定のショートカット: Delete (セル選択モードのみ)
- 既定のショートカット (Mac): なし

## プラグイン コマンド ID

```
EEID_CLEAR_CONTENTS (4033)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4033);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4033
```
