# \[オプションを指定して比較\] コマンド

## 概要

比較のウィザードを開始して最近表示した 2 個の文書を比較します。

## 説明

[\[ファイルの比較\] ウィザード](../../dlg/compare_wizard/index)を表示し、オプションを指定して、最近表示した 2 個の文書を比較します。

高速ビュー モードの文書も、文書のすべての行の位置を調べた後に比較できます。文書が高速ビュー モードの時は、[[コメントを無視]](ignore_comment)、[[他へコピー]](copy_to_other)、[[すべて他へコピー]](copy_all_to_other) コマンドは使用できません。

## 実行方法

- 既定のメニュー: \[比較\] \- \[オプションを指定して比較\]
- [すべてのコマンド](../../glossary/allcommands): \[比較\] \- \[オプションを指定して比較\]
- ツール バー: なし
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_COMPARE_OPTIONS (4493)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4493);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4493
```
