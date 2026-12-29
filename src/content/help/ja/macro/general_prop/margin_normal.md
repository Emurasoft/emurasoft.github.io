# MarginNormal プロパティ (GeneralProp オブジェクト)

行を折り返す長さを、バイト単位で指定します。[`WrapMode`](wrap_mode) プロパティが eeWrapByChar の場合にだけ使用されます。構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の
\[普通行の文字数\] テキスト ボックスに相当します。

### \[JavaScript\]

```javascript
n = object.MarginNormal;
object.MarginNormal = n;
```

### \[VBScript\]

```vbscript
n = object.MarginNormal
object.MarginNormal = n
```

## パラメーター

`n`

文字数を 10 から 32767 までの値で指定します。この範囲外の値を指定するとエラーが発生します。

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.General.MarginNormal = 80;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
