# \[コピー\] コマンド

## 概要

選択範囲または現在行をコピーしてクリップボードに保存します。

## 説明

選択されたテキストをクリップボードにコピーします。テキストが選択されていない場合は、現在行をコピーします。この操作の後、別の場所にカーソルを移動して
[\[貼り付け\] コマンド](edit_paste) を実行することにより、コピーしたテキストを貼り付けることができます。

## 実行方法

- 既定のメニュー: \[編集\] \- \[コピー\]
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[コピー\] \- \[コピー\]
- ツール バー: ![コピー ボタン](../../images/copy.webp)
- ステータス バー: なし
- 既定のショートカット: Ctrl+C または Ctrl+Insert
- 既定のショートカット (Mac): ⌘C

## プラグイン コマンド ID

```
EEID_EDIT_COPY (4127)
```

## マクロ

### \[JavaScript\]

```javascript
document.selection.Copy(eeCopyUnicode);
```

### \[VBScript\]

```vbscript
document.selection.Copy eeCopyUnicode
```
