# \[CSV (複数項目)\] コマンド

## 概要

文書を指定するCSVとして表示します (複数項目)。

## 説明

文書を指定するCSVとして表示します。

メニューで Shift キーを押しながらこのコマンドを選択すると、グループのすべての文書でこのコマンドを実行します。Shift キーを押している間は、メニューのコマンド名の後に「(グループのすべての文書)」と表示されます。

## 実行方法

- 既定のメニュー: \[CSV\] - (CSV)
- [すべてのコマンド](../../glossary/allcommands): \[CSV\] - (CSV)
- ツール バー: ![CSVボタン](../../images/csv_mode.webp) (CSV)
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
From EEID_SV_MODE through EEID_SV_MODE + 63 (from 22528 through 22528 + 63)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22528 + i);  // i は 0 から 63 までの整数
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22528 + i  ' i は 0 から 63 までの整数
```
