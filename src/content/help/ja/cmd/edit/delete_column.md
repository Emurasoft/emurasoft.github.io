# \[列の削除\] コマンド

## 概要

選択列または現在列を削除します。

## 説明

選択列または現在列を削除します。このコマンドは、CSV モードまたはバイナリ (16進数表示) でのみ使用でき、書き換え禁止の文書や部分編集が設定されている場合は使用できません。

## 実行方法

- 既定のメニュー: なし
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[削除\] \- \[列の削除\]
- ツール バー: なし
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_DELETE_COLUMN (3962)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3962);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3962
```
