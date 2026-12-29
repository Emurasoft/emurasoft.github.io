# GeneralProp オブジェクト

このオブジェクトには、構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`General`](../config/general) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`AllowControlCharacter`](allow_control_character) | 構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の \[制御文字の入力を許可\] チェック ボックスに相当します。 |
| [`LineColumnMode`](line_column_mode) | 構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の \[行、桁の表示方法\] ドロップダウン リスト ボックスに相当します。 |
| [`LineNumbersZeroBase`](line_numbers_zero_base) | 構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の \[0から始まる行、桁の番号を表示\] チェック ボックスに相当します。 |
| [`MarginNormal`](margin_normal) | 構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の \[普通行の文字数\] テキスト ボックスに相当します。 |
| [`MarginQuote`](margin_quote) | 構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の \[引用行の文字数\] テキスト ボックスに相当します。 |
| [`NoSpaceEdge`](no_space_edge) | 構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の \[ウィンドウ左端に空白を入れない\] チェック ボックスに相当します。 |
| [`OpenIME`](open_ime) | 構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の \[かな漢字変換を起動\] チェック ボックスに相当します。 |
| [`PasteAnsi`](paste_ansi) | 構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の \[常にシステム既定エンコードで貼り付け\] チェック ボックスに相当します。 |
| [`PreserveReturnsClipboard`](preserve_returns_clipboard) | 構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の \[クリップボードで改行コードを保持\] チェック ボックスに相当します。 |
| [`QuoteCharacter`](quote_character) | 構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の \[引用マーク\] テキスト ボックス相当します。 |
| [`ShowLineNumbers`](show_line_numbers) | 構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の \[行番号を表示\] チェック ボックスに相当します。 |
| [`ShowPage`](show_page) | 構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の \[ページ番号を表示\] チェック ボックスに相当します。 |
| [`ShowRuler`](show_ruler) | 構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の \[ルーラーを表示\] チェック ボックスに相当します。 |
| [`VirtualSpace`](virtual_space) | 構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の \[フリー カーソル モード\] チェック ボックスに相当します。 |
| [`WrapMode`](wrap_mode) | 構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の \[折り返し方法\] ドロップダウン リスト ボックスに相当します。 |

## 例

### \[JavaScript\]

次の例では、ルーラーと行番号を表示します。

```javascript
cfg = document.Config;
cfg.General.ShowRuler = true;
cfg.General.ShowLineNumbers = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

```{toctree}
:hidden:
:maxdepth: 1
allow_control_character
line_column_mode
line_numbers_zero_base
margin_normal
margin_quote
no_space_edge
open_ime
paste_ansi
preserve_returns_clipboard
quote_character
show_line_numbers
show_page
show_ruler
virtual_space
wrap_mode
```
