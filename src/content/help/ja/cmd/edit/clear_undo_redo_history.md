# \[元に戻す/やり直しの履歴をすべてクリア\] コマンド

## 概要

元に戻す/やり直しの履歴をすべてクリアします。

## 説明

元に戻す/やり直しの履歴をすべてクリアします。履歴をクリアする前に確認メッセージが表示されます。このコマンドは、元に戻す/やり直しの履歴がない場合は使用できません。

## 実行方法

- 既定のメニュー: なし
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[元に戻す\] \- \[元に戻す/やり直しの履歴をすべてクリア\]
- ツール バー: ![元に戻す矢印](../../images/editundo.webp) (矢印の部分) / ![やり直し矢印](../../images/editredo.webp) (矢印の部分)
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_CLEAR_UNDO_REDO_HISTORY (4063)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4063);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4063
```
