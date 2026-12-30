# Editor\_GetLineW

檢索指定行的 Unicode 文字。您能直接用該內嵌函式或明確地傳送
[EE\_GET\_LINEW](../message/ee_get_linew) 訊息。

```cpp
UINT_PTR Editor_GetLineW( HWND hwnd, GET_LINE_INFO* pGetLineInfo, LPWSTR szString );
UINT_PTR Editor_GetLineW( HWND hwnd, HEEDOC hDoc, UINT_PTR yLine, LPWSTR pBuf, UINT_PTR cchBuf, UINT flags, BYTE byteCrLf );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pGetLineInfo`

指標指向 [GET\_LINE\_INFO](../structure/get_line_info) 結構。

`szString`

指標指向會接收文字的緩衝區。

`hDoc`

指定目標文件的控制代碼。

`yLine`

指定要檢索的文字的行號，從零開始。該行必須存在。

`pBuf`

指標指向將接收文字的緩衝區。

`cchBuf`

指定要複製到由 `pBuf` 參數指定的緩衝區的最大字元數。如果指定 0，則返回值是可以接收文字的緩衝區所需的大小（以字元為單位）。

`flags`

該參數的低位字組是以下值的組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_LOGICAL | 指定 `yLine` 參數為邏輯座標。如果未指定，則為顯示座標。 |
| FLAG\_WITH\_CRLF | 在文字中加入該行的換行字元。在 26.5.3 和更早的版本中，如果未指定 FLAG\_LOGICAL，文件的最後一行也會加入 CR+LF。 |

該參數的高位字組會被忽略。目標文件由 `hDoc` 參數指定。

`byteCrLf`

不使用此參數。由於此參數是以值傳遞，此多載無法檢索該行的換行符號。若要檢索換行符號，請使用帶有 [GET\_LINE\_INFO](../structure/get_line_info) 結構的多載，並在其 `flags` 成員中指定 FLAG\_LOGICAL 和 FLAG\_GET\_CRLF\_BYTE。

## 返回值

如果 `cchBuf` 為零，則返回值是以字元為單位的，可以接收文字的緩衝區所需的大小。如果 `cchBuf` 非零，則不使用返回值。

## 範例

以下範例會計算文件中空行的數目。外掛程式的行號從 0 開始。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	UINT_PTR nEmpty = 0;
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	std::vector<WCHAR> buf;
	for( UINT_PTR y = 0; y < nLines; y++ ){
		GET_LINE_INFO gli = { 0 };
		gli.flags = FLAG_LOGICAL;
		gli.yLine = y;
		gli.cch = Editor_GetLineW( hwndView, &gli, NULL );   // 緩衝區的大小
		buf.resize( gli.cch + 1 );
		buf[0] = L'\0';
		Editor_GetLineW( hwndView, &gli, buf.data() );
		if( buf[0] == L'\0' )  nEmpty++;
	}

	WCHAR sz[80];
	swprintf_s( sz, L"%Iu of %Iu lines are empty.", nEmpty, nLines );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
