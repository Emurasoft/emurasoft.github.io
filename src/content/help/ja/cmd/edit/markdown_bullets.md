# \[箇条書き\] コマンド

## 概要

選択した行を箇条書きにするか、段落に戻します。

## 説明

現在行または選択された行を、順序なし (箇条書き) リストの項目にします。Markdown 文書で、行が既に箇条書きリストの項目である場合は、段落に戻します。

HTML 文書では、Markdown 構文の代わりに HTML タグを挿入します。このコマンドは、書き換え禁止の文書では使用できません。

## 実行方法

- 既定のメニュー: \[編集\] \- \[Markdown/HTML\] \- \[箇条書き\]
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[Markdown/HTML\] \- \[箇条書き\]
- ツール バー: ![箇条書きボタン](../../images/bullets.webp)
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_MARKDOWN_BULLETS (23266)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23266);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23266
```
