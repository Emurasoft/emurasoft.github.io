# GeneralProp 物件

此物件包含 **組態屬性** 中 [**一般**頁面](../../dlg/properties/general/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`General`](../config/general) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`AllowControlCharacter`](allow_control_character) | 與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **允許插入控制字元** 核取方塊相對應。 |
| [`LineColumnMode`](line_column_mode) | 與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **行和欄顯示為** 下拉清單方塊相對應。 |
| [`LineNumbersZeroBase`](line_numbers_zero_base) | 與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **顯示從 0 開始的行/欄號** 核取方塊相對應。 |
| [`MarginNormal`](margin_normal) | 與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **標準行邊界** 文字方塊相對應。 |
| [`MarginQuote`](margin_quote) | 與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **引用行邊界** 文字方塊相對應。 |
| [`NoSpaceEdge`](no_space_edge) | 與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **視窗左邊緣不顯示空白** 核取方塊相對應。 |
| [`OpenIME`](open_ime) | 與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **執行輸入法編輯程式** 核取方塊相對應。 |
| [`PasteAnsi`](paste_ansi) | 與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **貼為系統預設編碼** 核取方塊相對應。 |
| [`PreserveReturnsClipboard`](preserve_returns_clipboard) | 與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **在剪貼簿上保留換行字元(CR/LF)** 核取方塊相對應。 |
| [`QuoteCharacter`](quote_character) | 與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **引用字元** 文字方塊相對應。 |
| [`ShowLineNumbers`](show_line_numbers) | 與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **顯示行號** 核取方塊相對應。 |
| [`ShowPage`](show_page) | 與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **顯示頁碼** 核取方塊相對應。 |
| [`ShowRuler`](show_ruler) | 與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **顯示尺規** 核取方塊相對應。 |
| [`VirtualSpace`](virtual_space) | 與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **啟用虛擬空格** 核取方塊相對應。 |
| [`WrapMode`](wrap_mode) | 與組態屬性中 [**一般** 頁面](../../dlg/properties/general/index) 上的 **自動換行** 下拉清單方塊相對應。 |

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
