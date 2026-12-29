# TextColor プロパティ (DisplayItem オブジェクト)

文字色を 0 から 0xFFFFFF までの RGB 値で指定します。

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

最下位のバイトが赤、次のバイトが緑、最上位のバイトが青を表します (`red | ( green << 8 ) | ( blue << 16 )`)。たとえば、純粋な赤は 0x0000FF です。

## 例

### \[JavaScript\]

次の例では、コメントの文字色を緑に変更します。

```javascript
cfg = document.Config;
item = cfg.Display.ColorList.Item( eeColorComment );
item.TextColor = 0 | ( 128 << 8 ) | ( 0 << 16 );
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
