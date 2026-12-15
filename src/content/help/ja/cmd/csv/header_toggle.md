# \[列ヘッダー\] コマンド

## 概要

CSV用の列ヘッダーの表示/非表示を切り替えます。

## 説明

すべてのCSV文書で列ヘッダーの表示/非表示を切り替えます。このコマンドは、\[カスタマイズ\] ダイアログ ボックスの [\[CSVオプション\] ページ](../../dlg/customize/csv_options/index) の \[列ヘッダーを表示する\] チェック ボックスをオンまたはオフにします。このチェック ボックスがオンの場合、CSV フォーマットのいずれかを選択すると列ヘッダーが表示されます。このコマンドは、CSV、TSV、または DSV モードでのみ使用できます。

## 実行方法

- 既定のメニュー: \[CSV\] - \[列ヘッダー\]
- [すべてのコマンド](../../glossary/allcommands): \[CSV\] \- \[CSV用の列ヘッダー\]
- ツール バー: ![ヘディング (ポップアップ メニュー)](../../images/heading.webp) \+ \[列ヘッダー\]
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_HEADER_TOGGLE (3985)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3985);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3985
```
