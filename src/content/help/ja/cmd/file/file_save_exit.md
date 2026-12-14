# \[保存して閉じる\] コマンド

## 概要

ファイルを保存して閉じます。

## 説明

作業中の文書の変更を保存して閉じます。

メニューで Shift キーを押しながらこのコマンドを選択すると、[\[すべて保存して閉じる\] コマンド](save_exit_all) と同様に、すべてのウィンドウの文書を保存して閉じます。Shift キーを押している間は、メニューのコマンド名の後に「(すべてのウィンドウ)」と表示されます。

## 実行方法

- 既定のメニュー: \[ファイル\] \- \[保存して閉じる\]
- [すべてのコマンド](../../glossary/allcommands): \[ファイル\] \- \[閉じる\] \- \[保存して閉じる\]
- ツール バー: ![保存して閉じる](../../images/filesaveexit.webp)
- ステータス バー: なし
- 既定のショートカット: Ctrl+E
- 既定のショートカット (Mac): ⌃⌘W

## プラグイン コマンド ID

```
EEID_FILE_SAVE_EXIT (4116)
```

## マクロ

## \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4116);
```

## \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4116
```
