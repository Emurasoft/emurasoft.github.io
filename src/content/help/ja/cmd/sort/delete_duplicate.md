# \[重複行の削除\] コマンド

## 概要

選択範囲または文書全体から重複行を削除します。

## 説明

選択範囲または文書全体から重複行を削除します。

メニューで Shift キーを押しながらこのコマンドを選択すると、グループのすべての文書でこのコマンドを実行します。Shift キーを押している間は、メニューのコマンド名の後に「(グループのすべての文書)」と表示されます。

## 実行方法

- 既定のメニュー: \[並べ替え\] \- \[重複行の削除\]
- [すべてのコマンド](../../glossary/allcommands): \[並べ替え\] \- \[重複行の削除\]
- ツール バー: ![重複行の削除](../../images/deleteduplicatelines.webp)
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_DELETE_DUPLICATE (4564)
```

## マクロ

### \[JavaScript\]

```javascript
document.DeleteDuplicates("",0);
```

### \[VBScript\]

```vbscript
document.DeleteDuplicates "",0
```
