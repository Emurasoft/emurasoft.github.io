# UsePrinterFont プロパティ (FontProp オブジェクト)

フォントの一覧に、通常使うプリンターのフォントを含めるかどうかを指定します。[\[カスタマイズ フォント\] ダイアログ ボックス](../../dlg/properties/font/index) の \[通常のプリンター用フォントも含める\] チェック ボックスに相当します。

### \[JavaScript\]

```javascript
b = object.UsePrinterFont;
object.UsePrinterFont = b;
```

### \[VBScript\]

```vbscript
b = object.UsePrinterFont
object.UsePrinterFont = b
```

## 例

### \[JavaScript\]

次の例では、現在の構成のこの設定を変更し、構成を保存します。

```javascript
cfg = document.Config;
cfg.Font.UsePrinterFont = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
