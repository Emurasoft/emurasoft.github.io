# GeneralProp オブジェクト

このオブジェクトには、構成のプロパティの [\[基本\] ページ](../../dlg/properties/general/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`General`](../config/general) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`AllowControlCharacter`](allow_control_character) | ショートカット キーとして割り当てられていない場合に、Ctrl キーと英字キーで制御文字を入力できるようにするかどうかを指定します。 |
| [`LineColumnMode`](line_column_mode) | 行番号と桁番号を表示する時の、行と桁の数え方を指定します。 |
| [`LineNumbersZeroBase`](line_numbers_zero_base) | 画面に表示する行番号と桁番号を 0 から始めるかどうかを指定します。マクロで使用する番号は変わりません。 |
| [`MarginNormal`](margin_normal) | 行を折り返す長さを、バイト単位で指定します。[`WrapMode`](wrap_mode) プロパティが eeWrapByChar の場合にだけ使用されます。 |
| [`MarginQuote`](margin_quote) | 引用行を折り返す長さを、バイト単位で指定します。[`WrapMode`](wrap_mode) プロパティが eeWrapByChar の場合にだけ使用されます。 |
| [`NoSpaceEdge`](no_space_edge) | 行番号を表示していない時に、ウィンドウの左端に空白を入れずに文字を表示するかどうかを指定します。 |
| [`OpenIME`](open_ime) | EmEditor の起動時に、かな漢字変換 (IME) をオンにするかどうかを指定します。 |
| [`PasteAnsi`](paste_ansi) | 文字列を、Unicode ではなく、常にシステム既定エンコードで貼り付けるかどうかを指定します。 |
| [`PreserveReturnsClipboard`](preserve_returns_clipboard) | 文字列をコピーして貼り付ける時に、改行コードをそのまま保持するかどうかを指定します。 |
| [`QuoteCharacter`](quote_character) | 引用行の先頭の文字を指定します。[\[引用付きコピー\] コマンド](../../cmd/edit/edit_copy_prefix)でも、この文字が使用されます。 |
| [`ShowLineNumbers`](show_line_numbers) | 左端に行番号を表示するかどうかを指定します。 |
| [`ShowPage`](show_page) | 印刷する各ページの終わりの位置と、ページ番号を表示するかどうかを指定します。 |
| [`ShowRuler`](show_ruler) | 上部にルーラーを表示するかどうかを指定します。 |
| [`VirtualSpace`](virtual_space) | カーソルを行末より右に移動できるようにするかどうかを指定します。 |
| [`WrapMode`](wrap_mode) | 長い行を折り返すかどうかと、折り返す位置を指定します。 |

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
