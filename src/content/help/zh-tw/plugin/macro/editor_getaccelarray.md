# Editor\_GetAccelArray

檢索快速鍵的陣列。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_ACCEL\_ARRAY](../message/ee_get_accel_array) 訊息。

```cpp
UINT Editor_GetAccelArray( HWND hwnd, ACCEL* pAccel, UINT nBufSize );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nBufSize`

指定接收快速鍵陣列的緩衝區的大小，以 ACCEL 結構的數目表示。如果此值小於必需的大小，則不會複製任何內容。如果此值為 0，`pAccel` 可以是 NULL。

`pAccel`

指定指標指向接收 ACCEL 結構陣列的緩衝區。

## 返回值

返回值是接收快速鍵陣列所需的緩衝區大小，以 ACCEL 結構的數目表示。

## 範例

以下範例會顯示組態中使用 CTRL 鍵的快速鍵數目。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT nSize = Editor_GetAccelArray( hwndView, NULL, 0 );
	std::vector<ACCEL> aAccel( nSize );
	Editor_GetAccelArray( hwndView, aAccel.data(), nSize );
	int nCount = 0;
	for( const ACCEL& accel : aAccel ){
		if( accel.fVirt & FCONTROL )  nCount++;
	}
	WCHAR sz[80];
	swprintf_s( sz, L"%d shortcut keys use the CTRL key.", nCount );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 7.00 或之後的版本。
