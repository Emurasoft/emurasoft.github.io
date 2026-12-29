# Editor\_EnumHighlight

列舉醒目提示的字串。您能直接用該內嵌函式或明確地傳送 [EE\_ENUM\_HIGHLIGHT](../message/ee_enum_highlight) 訊息。

```cpp
size_t Editor_EnumHighlight( HWND hwnd, LPWSTR pBuf, size_t cchBuf );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`cchBuf`

用字元數指定緩衝區大小。要注意的是兩個空字元會被新增到醒目提示字串清單末尾。如果指定的數值為 0，該訊息會返回需要檢索醒目提示字串清單的大小。

`pBuf`

指定指標指向緩衝區來檢索醒目提示字串清單。在這個緩衝區內，由一個空字元分隔的可用的醒目提示字串清單會被檢索。兩個空字元會被新增到醒目提示字串清單末尾。如果 `cchBuf` 為 0，`pBuf` 可以是 NULL。

每個字串的第一個字元表示顏色和下列值的組合。

| 值 | 含義 |
| --- | --- |
| 從 0 到 9 | 顏色。用 HIGHLIGHT\_COLOR\_MASK 作為掩碼。 |
| HIGHLIGHT\_WORD | 全詞符合時醒目提示。 |
| HIGHLIGHT\_RIGHT\_SIDE | 醒目提示到選定單字右側。 |
| HIGHLIGHT\_INSIDE\_TAG | 僅在標記內。 |
| HIGHLIGHT\_REG\_EXP | 規則運算式。 |
| HIGHLIGHT\_CASE | 符合大小寫。 |
| HIGHLIGHT\_RIGHT\_ALL | 醒目提示單字與其右側區域。 |

此字元可能為 0，因此空字串不一定是清單的結尾。請讀取到傳回的大小為止。

## 返回值

返回值是檢索醒目提示字串清單的必需大小。

## 範例

以下範例會將組態中醒目提示的字串寫入輸出列。每個字串的第一個字元包含顏色和選項。此字元可能為 0，因此迴圈會在緩衝區的結尾結束，而不是在空字串處結束。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const size_t cch = Editor_EnumHighlight( hwndView, NULL, 0 );
	if( cch <= 1 )  return;   // 沒有醒目提示的字串
	std::vector<WCHAR> buf( cch );
	Editor_EnumHighlight( hwndView, buf.data(), (UINT)cch );

	std::wstring str;
	LPCWSTR p = buf.data();
	LPCWSTR pEnd = p + cch - 1;
	while( p < pEnd ){
		WCHAR szColor[20];
		swprintf_s( szColor, L"Color %d: ", ( *p++ & HIGHLIGHT_COLOR_MASK ) + 1 );
		str += szColor;
		str += p;
		str += L"\r\n";
		p += wcslen( p ) + 1;
	}
	Editor_OutputString( hwndView, str.c_str(), FLAG_OPEN_OUTPUT | FLAG_CLEAR_OUTPUT );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 7.00 或之後的版本。
