# \[Unicode正規化形式KD (互換分解)\] コマンド

## 概要

選択テキストに Unicode正規化形式KD (互換分解) を適用します。

## 説明

選択テキストに「 [Unicode Standard Annex #15 Unicode Normalization Forms](https://unicode.org/reports/tr15/)」で定義された Unicode正規化形式KD (互換分解) を適用します。

選択範囲がない場合は、文書全体を選択するかどうかを確認するメッセージが表示されます。

## 実行方法

- 既定のメニュー: \[変換\] \- \[選択範囲のエンコード/デコード\] \- \[Unicode正規化形式KD (互換分解)\]
- [すべてのコマンド](../../glossary/allcommands): \[変換\] \- \[選択範囲のエンコード/デコード\] \- \[Unicode正規化形式KD (互換分解)\]
- ツール バー: なし
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_UNICODE_NORM_FKD (4056)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4056);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4056
```
