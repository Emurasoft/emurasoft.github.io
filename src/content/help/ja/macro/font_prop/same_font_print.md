# SameFontPrint プロパティ (FontProp オブジェクト)

表示用のフォントを印刷にも使用するかどうかを指定します。[\[カスタマイズ フォント\] ダイアログ ボックス](../../dlg/properties/font/index) の
\[印刷フォントに表示フォントを使用\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.SameFontPrint;
object.SameFontPrint = b;
```

### \[VBScript\]

```vbscript
b = object.SameFontPrint
object.SameFontPrint = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Font.SameFontPrint = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
