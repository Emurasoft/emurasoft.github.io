# \[挿入/上書\] コマンド

## 概要

挿入/上書モードを切り替えます。

## 説明

挿入/上書モードを切り替えます。通常、EmEditor は、挿入モードで起動します。挿入モードの時は、カーソルは I の形をしていて、文字を入力すると以前の文字を削除せずに新しい文字を挿入します。上書モードになると、カーソルは ■ の形になり、文字を入力すると、以前の文字上に新しい文字を上書します。このコマンドを実行すると、挿入モードと上書モードを切り替えます。 [\[カスタマイズ\] ダイアログ ボックス](../../dlg/customize/index) の
[\[ウィンドウ\] ページ](../../dlg/customize/window/index) の
\[挿入/上書状態を保存\] チェック ボックスがチェックされている場合、上書モードの状態で EmEditor を終了すると、次回 EmEditor を上書モードで起動します。

## 実行方法

- 既定のメニュー: なし
- [すべてのコマンド](../../glossary/allcommands): \[挿入\] \- \[挿入/上書の切り替え\]
- ツール バー: なし
- ステータス バー: なし
- 既定のショートカット: Insert
- 既定のショートカット (Mac): Insert

## プラグイン コマンド ID

```
EEID_INSERT (4142)
```

## マクロ

### \[JavaScript\]

```javascript
document.selection.OverwriteMode = !document.selection.OverwriteMode;
```

### \[VBScript\]

```vbscript
document.selection.OverwriteMode = NOT document.selection.OverwriteMode
```
