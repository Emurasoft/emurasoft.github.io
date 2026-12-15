# \[AIプロンプト\] コマンド

## 概要

指定する AI プロンプトで質問します (複数項目)。

## 説明

このコマンドは通常、複数のメニュー項目から成り立っています。 [カスタマイズ] ダイアログ ボックスの [\[AIプロンプト\] ページ](../../dlg/customize/ai_list/index) で定義されている AI プロンプトに対して実行できます。このコマンドを実行すると、指定した AI プロンプトを使って AI に質問します。

## 実行方法

- 既定のメニュー: \[AI\] \- (AIプロンプト)
- [すべてのコマンド](../../glossary/allcommands): \[AI\] \- (AIプロンプト)
- ツール バー: AI ツール バーの各ボタン
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
From EEID_AI_ITEM1 through EEID_AI_ITEM1 + 1023 (from 29184 through 29184 + 1023)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(29184+i);  // i は 0 から 1023 までの整数
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 29184+i  ' i は 0 から 1023 までの整数
```
