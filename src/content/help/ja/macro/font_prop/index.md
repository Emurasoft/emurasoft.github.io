# FontProp オブジェクト

このオブジェクトには、構成のプロパティの [\[フォントの設定\] ダイアログ ボックス](../../dlg/properties/font/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`Font`](../config/font) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`DisplayList`](display_list) | 表示用フォントの [FontList コレクション](../font_list/index) を取得します。 |
| [`PrintList`](print_list) | 印刷用フォントの [FontList コレクション](../font_list/index) を取得します。 |
| [`SameFontPrint`](same_font_print) | 表示用のフォントを印刷にも使用するかどうかを指定します。 |
| [`UsePrinterFont`](use_printer_font) | フォントの一覧に、通常使うプリンターのフォントを含めるかどうかを指定します。 |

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
