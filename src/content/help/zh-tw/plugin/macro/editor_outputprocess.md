# Editor\_OutputProcess

執行一個程式並將其輸出重新導向到輸出列或文件，或將文字傳送到正在執行的程式的標準輸入。您能直接用該內嵌函式或明確地傳送帶有 [PROCESS\_INFO](../structure/process_info) 結構的 [EE\_OUTPUT\_PROCESS](../message/ee_output_process) 訊息。

```cpp
BOOL Editor_OutputProcess( HWND hwnd, LPCWSTR pszAppName, LPCWSTR pszCmdLine, LPCWSTR pszDir, UINT nFlags, UINT nCP );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pszAppName`

指定要執行的程式。此參數可以是 NULL。

`pszCmdLine`

指定命令列。第一行之後的各行會被傳送到程式的標準輸入。如果指定了 FLAG\_STDIN，則指定要傳送到正在執行的程式的標準輸入的文字。

`pszDir`

指定程式的目前目錄。此參數可以是 NULL。

`nFlags`

指定下列值的組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_FOCUS\_OUTPUT | 把鍵盤焦點設定到輸出列上。 |
| FLAG\_CLEAR\_OUTPUT | 在程式啟動前清除輸出列中的內容。 |
| FLAG\_INCLUDE\_STDERR | 包含標準錯誤輸出。 |
| FLAG\_INSERT\_VIEW | 將輸出插入到文件的游標位置，而不是輸出列。 |
| FLAG\_KEEP\_DEST\_RETURN\_TYPE | 與 FLAG\_INSERT\_VIEW 一起使用時，將輸出的換行符轉換為文件的換行符類型。 |
| FLAG\_STDIN | 不啟動程式。將 `pszCmdLine` 傳送到已在執行的程式的標準輸入。 |
| FLAG\_WAIT\_FINISHED | 直到程式結束才返回。如果同時指定 FLAG\_INSERT\_VIEW，則忽略此旗標。 |
| FLAG\_CLOSE\_ON\_EXIT | 函式返回時關閉輸出列。 |
| FLAG\_ADD\_EOF | 在標準輸入的末尾新增檔案結束字元 (0x1A)。 |

`nCP`

指定程式輸入和輸出的代碼頁。0 表示系統 ANSI 代碼頁。

## 返回值

如果程式已啟動，返回值為非零值。使用 FLAG\_STDIN 時，如果文字已傳送到正在執行的程式，返回值為非零值。否則，返回值為零。如果先前啟動的程式仍在執行且未指定 FLAG\_STDIN，EmEditor 會先終止該程式（如果啟用了提示，會先詢問使用者）；如果使用者取消，返回值為零。

## 範例

以下範例會執行命令，並在輸出列中顯示其輸出。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_OutputString( hwndView, NULL, FLAG_OPEN_OUTPUT | FLAG_CLEAR_OUTPUT );
	Editor_OutputProcess( hwndView, NULL, L"cmd.exe /c ver", NULL, FLAG_WAIT_FINISHED | FLAG_INCLUDE_STDERR, GetOEMCP() );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
