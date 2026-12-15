# TextColor プロパティ (DisplayItem オブジェクト)

オブジェクトの文字色を指定します。

### \[JavaScript\]

```javascript
rgb = item.TextColor;
item.TextColor = rgb;
```

### \[VBScript\]

```vbscript
rgb = item.TextColor
item.TextColor = rgb
```

## 注意

値は 0 から 0xFFFFFF までの RGB 値である必要があります。このプロパティを設定すると、[TextMode](text_mode) は 0 (カスタム) になります。[TextMode](text_mode) が 1 (既定) または 2 (透明) の場合、このプロパティはシステムのウィンドウの文字色を返します。

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
