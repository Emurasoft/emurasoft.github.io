# \[部分編集の設定/解除\] コマンド

## 概要

選択範囲のみを編集可能な領域として設定または解除します。

## 説明

選択範囲のみ (選択範囲を含む論理行全体) を編集可能な領域として設定または解除します。

## 実行方法

- 既定のメニュー: \[編集\] \- \[部分編集\]
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[部分編集\] \- \[部分編集の設定/解除\]
- ツール バー: ![部分編集の設定/解除](../../images/narrowing.webp)
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_NARROWING_TOGGLE (4456)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4456);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4456
```
