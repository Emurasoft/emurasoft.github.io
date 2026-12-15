# \[選択範囲のタブを空白に変換\] コマンド

## 概要

選択範囲のタブを空白に変換します。

## 説明

選択範囲の行に存在するすべてのタブ文字を、同等の数の空白に変換します。タブの桁数については、プロパティの
[\[基本\] ページ](../../dlg/properties/general/index) の
\[タブ/インデント\] ボタンをクリックし、 [\[タブ/インデント\] ダイアログ ボックス](../../dlg/properties/general/indent/index) で設定できます。

選択範囲がない場合は、文書全体を選択するかどうかを確認するメッセージが表示されます。

## 実行方法

- 既定のメニュー: \[変換\] \- \[タブを空白に変換\]
- [すべてのコマンド](../../glossary/allcommands): \[変換\] \- \[タブを空白に変換\]
- ツール バー: なし
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_UNTABIFY (4357)
```

## マクロ

### \[JavaScript\]

```javascript
document.selection.Untabify();
```

### \[VBScript\]

```vbscript
document.selection.Untabify
```
