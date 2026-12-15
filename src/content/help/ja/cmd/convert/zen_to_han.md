# \[半角に変換\] コマンド

## 概要

選択範囲を半角に変換します。

## 説明

選択範囲に存在する全角文字を半角文字に変換します。例えば、Ａ (全角) は A (半角) に、ア (全角) は ｱ （半角) に変換します。

選択範囲がない場合は、文書全体を選択するかどうかを確認するメッセージが表示されます。

## 実行方法

- 既定のメニュー: \[変換\] \- \[半角に変換\]
- [すべてのコマンド](../../glossary/allcommands): \[変換\] \- \[半角に変換\]
- ツール バー: ![半角に変換](../../images/zen_to_han.webp)
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_ZEN_TO_HAN (4151)
```

## マクロ

### \[JavaScript\]

```javascript
document.selection.ChangeWidth(eeWidthHalfWidth | eeWidthAllTypes);
```

### \[VBScript\]

```vbscript
document.selection.ChangeWidth eeWidthHalfWidth Or eeWidthAllTypes
```

## 解説

このコマンドは、[\[半角/全角変換\] ダイアログ ボックス](../../dlg/convert/index) の \[オプションを既定として保存\] ボタンで保存したオプションも適用します。上記のマクロは、渡したフラグだけを適用します。これらのオプションを適用するには、`eeWidthJapaneseYen`、`eeWidthKoreanWon`、`eeWidthRightSingleQuotation`、または `eeWidthRightDoubleQuotation` を追加してください。
