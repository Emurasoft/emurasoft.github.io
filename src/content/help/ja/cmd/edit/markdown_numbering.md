# \[段落番号\] コマンド

## 概要

選択した行に段落番号を付けるか、段落に戻します。

## 説明

現在行または選択された行を、順序付き (段落番号) リストの項目にします。Markdown 文書で、行が既に段落番号リストの項目である場合は、段落に戻します。

HTML 文書では、Markdown 構文の代わりに HTML タグを挿入します。このコマンドは、書き換え禁止の文書では使用できません。

## 実行方法

- 既定のメニュー: \[編集\] \- \[Markdown/HTML\] \- \[段落番号\]
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[Markdown/HTML\] \- \[段落番号\]
- ツール バー: ![段落番号ボタン](../../images/markdown_numbering.webp)
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_MARKDOWN_NUMBERING (23265)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23265);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23265
```
