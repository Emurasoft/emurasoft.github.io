# Editor\_FindInFilesA

在指定路徑的多個檔案中搜尋一個 ANSI 字串。被搜尋的檔案清單會顯示在目前的視窗內。如果目前的文件被修改，EmEditor 會顯示是否將更改儲存到目前的檔案的提示訊息方塊。您能直接用該內嵌函式或明確地傳送
[EE\_FIND\_IN\_FILESA](../message/ee_find_in_filesa) 訊息。

即使指定了 FLAG\_FIND\_OUTPUT、FLAG\_FIND\_OPEN\_DIRECT 或 FLAG\_FIND\_OPEN\_FILTER，目前的文件也會關閉。若要保留該文件，請改用 [Editor\_FindInFiles 內嵌函式](editor_findinfiles)。

```cpp
BOOL Editor_FindInFilesA( HWND hwnd, GREP_INFOA* pGrepInfo );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pGrepInfo`

指定一個指標指向 [GREP\_INFOA 結構](../structure/grep_infoa)。

## 返回值

如果成功，返回 TRUE。如果使用者中止或發生錯誤，返回 FALSE。

## 支援版本

支援 EmEditor 4.02 或之後的版本。
