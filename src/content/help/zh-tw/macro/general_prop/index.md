# GeneralProp 物件

此物件包含 **組態屬性** 中 [**一般**頁面](../../dlg/properties/general/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`General`](../config/general) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`AllowControlCharacter`](allow_control_character) | 指定是否能以 Ctrl 加上字母鍵輸入控制字元，前提是該按鍵組合不是快速鍵。 |
| [`LineColumnMode`](line_column_mode) | 指定顯示行號和欄號時的計算方式。 |
| [`LineNumbersZeroBase`](line_numbers_zero_base) | 指定畫面上的行號和欄號是否從 0 開始。巨集中的編號不會變更。 |
| [`MarginNormal`](margin_normal) | 指定行的換行長度，以位元組為單位。僅當 [`WrapMode`](wrap_mode) 屬性為 eeWrapByChar 時才會使用。 |
| [`MarginQuote`](margin_quote) | 指定引用行的換行長度，以位元組為單位。僅當 [`WrapMode`](wrap_mode) 屬性為 eeWrapByChar 時才會使用。 |
| [`NoSpaceEdge`](no_space_edge) | 指定是否在未顯示行號時，讓文字緊貼視窗的左邊緣。 |
| [`OpenIME`](open_ime) | 指定是否在啟動 EmEditor 時開啟輸入法編輯器 (IME)。 |
| [`PasteAnsi`](paste_ansi) | 指定是否一律以系統預設編碼貼上文字，而不使用 Unicode。 |
| [`PreserveReturnsClipboard`](preserve_returns_clipboard) | 指定是否在複製和貼上文字時保留原來的換行字元。 |
| [`QuoteCharacter`](quote_character) | 指定引用行開頭的字元。[**複製為引用文字** 命令](../../cmd/edit/edit_copy_prefix)也會使用此字元。 |
| [`ShowLineNumbers`](show_line_numbers) | 指定是否在左側顯示行號。 |
| [`ShowPage`](show_page) | 指定是否顯示每個列印頁面的結尾和頁碼。 |
| [`ShowRuler`](show_ruler) | 指定是否在頂端顯示尺規。 |
| [`VirtualSpace`](virtual_space) | 指定是否能將游標移動到行尾之後。 |
| [`WrapMode`](wrap_mode) | 指定長行是否自動換行，以及換行的位置。 |

## 範例

### \[JavaScript\]

以下範例會顯示尺規和行號。

```javascript
cfg = document.Config;
cfg.General.ShowRuler = true;
cfg.General.ShowLineNumbers = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。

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
