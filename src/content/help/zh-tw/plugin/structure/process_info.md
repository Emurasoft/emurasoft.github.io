# PROCESS\_INFO

用於 [Editor\_OutputProcess](../macro/editor_outputprocess) 內嵌函式 ( [EE\_OUTPUT\_PROCESS](../message/ee_output_process) 訊息) 中。

```cpp
typedef struct _PROCESS_INFO {
	size_t cbSize;
	LPCWSTR pszAppName;
	LPCWSTR pszCmdLine;
	LPCWSTR pszDir;
	UINT nFlags;
	UINT nCP;
} PROCESS_INFO;
```

## 欄位

`cbSize`

必須是 sizeof( PROCESS\_INFO )。

`pszAppName`

指定要執行的程式。此欄位可以是 NULL。

`pszCmdLine`

指定命令列。第一行之後的各行會被傳送到程式的標準輸入。如果指定了 FLAG\_STDIN，則指定要傳送到執行中程式的標準輸入的文字。

`pszDir`

指定程式的目前目錄。此欄位可以是 NULL。

`nFlags`

從如下值中指定一個組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_FOCUS\_OUTPUT | 把鍵盤焦點設定到輸出列上。 |
| FLAG\_CLEAR\_OUTPUT | 在程式啟動前清除輸出列中的內容。 |
| FLAG\_INCLUDE\_STDERR | 包含標準錯誤輸出。 |
| FLAG\_INSERT\_VIEW | 將輸出插入到文件中的游標位置，而不是輸出列。 |
| FLAG\_KEEP\_DEST\_RETURN\_TYPE | 與 FLAG\_INSERT\_VIEW 一起使用時，將輸出的換行轉換為文件的換行類型。 |
| FLAG\_STDIN | 不啟動程式。將 `pszCmdLine` 傳送到已經在執行的程式的標準輸入。 |
| FLAG\_WAIT\_FINISHED | 程式結束之前不返回。如果同時指定 FLAG\_INSERT\_VIEW，則忽略此旗標。 |
| FLAG\_CLOSE\_ON\_EXIT | 訊息返回時關閉輸出列。 |
| FLAG\_ADD\_EOF | 在標準輸入的末尾新增檔案結束字元 (0x1A)。 |

`nCP`

指定程式輸入和輸出的字碼頁。0 表示系統的 ANSI 字碼頁。
