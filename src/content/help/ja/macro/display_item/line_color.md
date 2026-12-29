# LineColor プロパティ (DisplayItem オブジェクト)

下線の色を 0 から 0xFFFFFF までの RGB 値で指定します。

### \[JavaScript\]

```javascript
rgb = item.LineColor;
item.LineColor = rgb;
```

### \[VBScript\]

```vbscript
rgb = item.LineColor
item.LineColor = rgb
```

## 注意

値は 0 から 0xFFFFFF までの RGB 値である必要があります。

最下位のバイトが赤、次のバイトが緑、最上位のバイトが青を表します (`red | ( green << 8 ) | ( blue << 16 )`)。たとえば、純粋な赤は 0x0000FF です。

## バージョン

EmEditor Professional Version 19.1 以上で利用できます。
