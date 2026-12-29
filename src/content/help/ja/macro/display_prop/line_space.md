# LineSpace プロパティ (DisplayProp オブジェクト)

行と行の間隔を、1 行の高さの 10 分の 1 を単位として指定します。構成のプロパティの [\[表示\] ページ](../../dlg/properties/display/index) の
\[行間\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
n = object.LineSpace;
object.LineSpace = n;
```

### \[VBScript\]

```vbscript
n = object.LineSpace
object.LineSpace = n
```

## 解説

値は -2 から 30 まで指定できます。この範囲外の値を指定するとエラーが発生します。

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Display.LineSpace = 2;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
