# \[セル選択モード\] コマンド

## 概要

CSV文書でセル選択モードのオン/オフを切り替えます。

## 説明

CSV文書でセル選択モードのオン/オフを切り替えます。

メニューで Shift キーを押しながらこのコマンドを選択すると、グループのすべての文書でこのコマンドを実行します。Shift キーを押している間は、メニューのコマンド名の後に「(グループのすべての文書)」と表示されます。

## 実行方法

- 既定のメニュー: \[CSV\] - \[セル選択モード\]
- [すべてのコマンド](../../glossary/allcommands): \[CSV\] - \[セル選択モード\]
- ツール バー: ![セル選択モード](../../images/cell_selection_mode.webp)
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_CSV_CELL_MODE (3959)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3959);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3959
```
