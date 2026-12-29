# Editor\_OutputString

追加一個字串到輸出列中。您能直接用該內嵌函式或明確地傳送 [EE\_OUTPUT\_STRING](../message/ee_output_string) 訊息。

```cpp
BOOL Editor_OutputString( HWND hwnd, LPCWSTR pszString, UINT flags );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pszString`

指定要被追加的字串。如果您只想開啟、關閉或清除輸出列，此參數可以是 NULL。

`flags`

從如下值中指定一個組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_OPEN\_OUTPUT | 開啟輸出列。 |
| FLAG\_CLOSE\_OUTPUT | 關閉輸出列。 |
| FLAG\_FOCUS\_OUTPUT | 把鍵盤焦點設定到輸出列上。 |
| FLAG\_CLEAR\_OUTPUT | 清除輸出列中的內容。 |
| FLAG\_GREP\_OUTPUT | 把輸出列的內容當作「多檔尋找」的結果，因此按兩下一行會跳到該檔案和行。如果輸出列尚未開啟過，也不會自動換行。清除輸出列時，這個設定會被重設。 |

## 返回值

如果訊息成功，返回值為非零值。如果訊息不成功，返回值為零。

## 範例

以下範例會將一行寫入輸出列，並開啟輸出列。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"Lines: %Iu\r\n", Editor_GetLines( hwndView, POS_LOGICAL_W ) );
	Editor_OutputString( hwndView, sz, FLAG_OPEN_OUTPUT );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 7.00 或之後的版本。
