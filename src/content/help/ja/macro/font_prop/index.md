# FontProp オブジェクト

このオブジェクトには、構成のプロパティの [\[フォントの設定\] ダイアログ ボックス](../../dlg/properties/font/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`Font`](../config/font) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`DisplayList`](display_list) | 表示用フォントの [FontList コレクション](../font_list/index) を取得します。 |
| [`PrintList`](print_list) | 印刷用フォントの [FontList コレクション](../font_list/index) を取得します。 |
| [`SameFontPrint`](same_font_print) | [\[カスタマイズ フォント\] ダイアログ ボックス](../../dlg/properties/font/index) の \[印刷フォントに表示フォントを使用\] チェック ボックスに相当します。 |
| [`UsePrinterFont`](use_printer_font) | [\[カスタマイズ フォント\] ダイアログ ボックス](../../dlg/properties/font/index) の \[通常のプリンター用フォントも含める\] チェック ボックスに相当します。 |

## 例

### \[JavaScript\]

次の例では、標準フォントのサイズを変更します。

```javascript
cfg = document.Config;
cfg.Font.DisplayList.Item( eeFontNormal ).Size = 12;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
display_list
print_list
same_font_print
use_printer_font
```
