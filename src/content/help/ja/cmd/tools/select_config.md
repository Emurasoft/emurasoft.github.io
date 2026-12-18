# \[構成の一覧\] コマンド

## 概要

指定する構成を選択します (複数項目)。

## 説明

このコマンドは通常、複数のメニュー項目から成り立っています。定義されている構成に対して実行できます。このコマンドを実行すると、指定した構成を選択します。選択されている構成は、ステータス
バーの右から 5 番目の項目に表示されます。EmEditor を最初起動時は、通常、Text の構成が選択されています。

## 実行方法

- 既定のメニュー: \[ツール\] \- \[構成の選択\] \- (構成名)
- [すべてのコマンド](../../glossary/allcommands): \[ツール\] \- \[構成の選択\] \- (構成名)
- ツール バー: ![構成の一覧](../../images/configpopup.webp) (右側の矢印の部分) \-
(構成名)
- ステータス バー: (構成名をダブル クリック) \- (構成名)
- 既定のショートカット: なし

## プラグイン コマンド ID

```
From EEID_SELECT_CONFIG through EEID_SELECT_CONFIG + 255 (from 5120 through 5120 + 255)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(5120 + i);  // i は 0 から 255 までの整数
```

または

```javascript
document.ConfigName = "(構成名)";
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 5120 + i   ' i は 0 から 255 までの整数
```

または

```vbscript
document.ConfigName = "(構成名)"
```
