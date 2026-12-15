# \[全角に変換\] コマンド

## 概要

選択範囲を全角に変換します。

## 説明

選択範囲に存在する半角文字を全角文字に変換します。例えば、A (半角) は Ａ (全角) に、ｱ （半角) は ア (全角) に変換します。

選択範囲がない場合は、文書全体を選択するかどうかを確認するメッセージが表示されます。

## 実行方法

- 既定のメニュー: \[変換\] \- \[全角に変換\]
- [すべてのコマンド](../../glossary/allcommands): \[変換\] \- \[全角に変換\]
- ツール バー: ![全角に変換](../../images/han_to_zen.webp)
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_HAN_TO_ZEN (4152)
```

## マクロ

### \[JavaScript\]

```javascript
document.selection.ChangeWidth(eeWidthFullWidth | eeWidthAllTypes);
```

### \[VBScript\]

```vbscript
document.selection.ChangeWidth eeWidthFullWidth Or eeWidthAllTypes
```

## 解説

このコマンドは、[\[半角/全角変換\] ダイアログ ボックス](../../dlg/convert/index) の \[オプションを既定として保存\] ボタンで保存したオプションも適用します。上記のマクロは、渡したフラグだけを適用します。これらのオプションを適用するには、`eeWidthJapaneseYen`、`eeWidthKoreanWon`、`eeWidthRightSingleQuotation`、または `eeWidthRightDoubleQuotation` を追加してください。
