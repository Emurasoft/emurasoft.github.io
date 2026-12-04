# \[すべて保存して閉じる\] コマンド

## 概要

ファイルをすべて保存して閉じます。

## 説明

このコマンドを実行すると、開いている文書をすべて保存して閉じます。このコマンドは、 [\[すべて保存\] コマンド](file_save_all) の後、 [\[すべて閉じる\] コマンド](exit_all) を実行することと同等です。

## 実行方法

- 既定のメニュー: \[ファイル\] \- \[すべて保存して閉じる\]
- [すべてのコマンド](../../glossary/allcommands): \[ファイル\] \- \[閉じる\] \- \[すべて保存して閉じる\]
- ツール バー: ![すべて保存して閉じる](../../images/saveexitall.webp)
- ステータス バー: なし
- 既定のショートカット: Ctrl+Shift+E

## プラグイン コマンド ID

```
EEID_SAVE_EXIT_ALL （4118）
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4118);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4118
```
