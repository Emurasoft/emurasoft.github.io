# IndentColumns プロパティ (IndentProp オブジェクト)

1 つのインデントの幅を、文字数で指定します。[\[タブ/インデント\] ダイアログ ボックス](../../dlg/properties/general/indent/index) の \[インデントの桁数\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
n = object.IndentColumns;
object.IndentColumns = n;
```

### \[VBScript\]

```vbscript
n = object.IndentColumns
object.IndentColumns = n
```

## 解説

値は 1 から 255 まで指定できます。この範囲外の値を指定するとエラーが発生します。

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Indent.IndentColumns = 4;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
