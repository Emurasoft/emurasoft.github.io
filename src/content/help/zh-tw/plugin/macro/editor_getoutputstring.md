# Editor\_GetOutputString

檢索輸出列中的文字。您能直接用該內嵌函式或明確地傳送 [EE\_GET\_OUTPUT\_STRING](../message/ee_get_output_string)
訊息。

```cpp
UINT Editor_GetOutputString( HWND hwnd, UINT cchBuf, LPWSTR pBuf );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`cchBuf`

以字元為單位指定緩衝區大小，包括終止空字元。

`pBuf`

指定指標指向接收文字的緩衝區。

## 返回值

如果 `cchBuf` 為 0 或 `pBuf` 為 NULL，返回值是接收文字所需的緩衝區大小 (字元數，包括終止空字元)。否則，返回值是已複製的字元數 (包括終止空字元)。如果尚未建立輸出列，返回值為 0。

## 範例

以下範例會將輸出列的文字插入文件。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT cch = Editor_GetOutputString( hwndView, 0, NULL );
	if( cch <= 1 )  return;   // 輸出列是空的，或尚未開啟過
	std::vector<WCHAR> buf( cch );
	Editor_GetOutputString( hwndView, cch, buf.data() );
	Editor_InsertW( hwndView, buf.data() );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 9.00 或之後的版本。
