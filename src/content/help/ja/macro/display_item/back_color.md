# BackColor プロパティ (DisplayItem オブジェクト)

オブジェクトの背景色を指定します。

### \[JavaScript\]

```javascript
rgb = item.BackColor;
item.BackColor = rgb;
```

### \[VBScript\]

```vbscript
rgb = item.BackColor
item.BackColor = rgb
```

## 注意

値は 0 から 0xFFFFFF までの RGB 値である必要があります。このプロパティを設定すると、[BackMode](back_mode) は 0 (カスタム) になります。[BackMode](back_mode) が 1 (既定) または 2 (透明) の場合、このプロパティはシステムのウィンドウの背景色を返します。

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
