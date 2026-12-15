# \[不要な引用符を削除\] コマンド

## 概要

CSV文書の不要な2重引用符を削除します。

## 説明

CSV文書の不要な2重引用符を削除します。

メニューで Shift キーを押しながらこのコマンドを選択すると、グループのすべての文書でこのコマンドを実行します。Shift キーを押している間は、メニューのコマンド名の後に「(グループのすべての文書)」と表示されます。

## 実行方法

- 既定のメニュー: \[CSV\] \- \[高度\] \- \[不要な引用符を削除\]
- [すべてのコマンド](../../glossary/allcommands): \[CSV\] \- \[高度\] \- \[不要な引用符を削除\]
- ツール バー: ![CSVコンバーター](../../images/convert_to.webp) \+ \[不要な引用符を削除\]
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_REMOVE_UNNECESSARY_QUOTES (3902)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3902);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3902
```
