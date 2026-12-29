# Editor\_IsCharHalfOrFull

判斷以（1）UTF-16字元值或（2）純量值表示的指定字元是半形還是全形字元。（3）它也可以計算指定字串的總寬度。您能直接用該內嵌函式或明確地傳送
[EE\_IS\_CHAR\_HALF\_OR\_FULL](../message/ee_is_char_half_or_full) 訊息。

```cpp
(1) int Editor_IsCharHalfOrFull( HWND hwnd, WCHAR ch );
(2) int Editor_IsCharHalfOrFull( HWND hwnd, UINT nScalar );
(3) INT_PTR Editor_IsCharHalfOrFull( HWND hwnd, LPCWSTR pStr, INT_PTR cchStr );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`ch`

（1）表示為 UTF-16 字元值的要查詢的 Unicode 字元。

`nScalar`

(2) 表示為純量值的要查詢的 Unicode 字元。

`pStr`

(3) 要查詢的 UTF-16 字串。一個 Tab 計為 1。

`cchStr`

(3) 要查詢的字串的長度，以 UTF-16 字元數為單位。

## 返回值

(1) 如果 `ch` 是半形字元，返回 1；如果 `ch` 是全形字元，或是高位或低位代理項字元，返回 2。如果指定的字元不會使字元位置前進，它可能會返回 0。

(2) 如果 `nScalar` 是半形字元，返回 1；如果 `nScalar` 是全形字元，返回 2。如果指定的字元不會使字元位置前進，它可能會返回 0。

(3) 返回指定字串和長度的總寬度數。

## 範例

以下範例會顯示游標位置的字元寬度。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	GET_LINE_INFO gli = { 0 };
	gli.flags = FLAG_LOGICAL;
	gli.yLine = pt.y;
	gli.cch = Editor_GetLineW( hwndView, &gli, NULL );
	std::vector<WCHAR> buf( gli.cch + 1 );
	Editor_GetLineW( hwndView, &gli, buf.data() );
	if( (UINT_PTR)pt.x + 1 >= gli.cch )  return;   // 行尾，或行尾之後 (虛擬空間)

	WCHAR sz[80];
	swprintf_s( sz, L"The width is %d.", Editor_IsCharHalfOrFull( hwndView, buf[pt.x] ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
