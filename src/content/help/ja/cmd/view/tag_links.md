# \[タグ リンク\] コマンド

## 概要

タグにハイパーリンクを表示します。

## 説明

タグにハイパーリンクを表示します。\[ファイルから検索\] を実行して結果ファイルを保存し、後でまたそのファイルを開くと、ファイルにあったハイパーリンクは消えてしまいます。本コマンドにより、ハイパーリンクを再表示できます。

## 実行方法

- 既定のメニュー: \[表示\] \- \[タグ リンク\]
- [すべてのコマンド](../../glossary/allcommands): \[表示\] \- \[タグ リンク\]
- ツール バー: なし
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_TAG_LINKS (23241)
```

## マクロ

### \[JavaScript\]

```javascript
document.HighlightTag = !document.HighlightTag;
```

### \[VBScript\]

```vbscript
document.HighlightTag = Not document.HighlightTag
```
