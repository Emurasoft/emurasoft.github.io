# \[設定の一覧\] コマンド

## 概要

指定する設定を選択します (複数項目)。

## 説明

このコマンドは通常、複数のメニュー項目から成り立っています。定義されている設定に対して実行できます。このコマンドを実行すると、指定した設定を選択します。選択されている設定は、ステータス
バーの右から 5 番目の項目に表示されます。EmEditor を最初起動時は、通常、Text の設定が選択されています。

## 実行方法

- 既定のメニュー: \[ツール\] \- \[設定の選択\] \- (設定名)
- [すべてのコマンド](../../glossary/allcommands): \[ツール\] \- \[設定の選択\] \- (設定名)
- ツール バー: ![設定の一覧](../../images/configpopup.webp) (右側の矢印の部分) \-
(設定名)
- ステータス バー: (設定名をダブル クリック) \- (設定名)
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_SELECT_CONFIG から EEID_SELECT_CONFIG + 255 まで (5120 から 5120 + 255 まで)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(5120 + i);  // i は 0 から 255 までの整数
```

### または

```javascript
document.ConfigName = "(設定名)";
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 5120 + i   ' i は 0 から 255 までの整数
```

### または

```vbscript
document.ConfigName = "(設定名)"
```
