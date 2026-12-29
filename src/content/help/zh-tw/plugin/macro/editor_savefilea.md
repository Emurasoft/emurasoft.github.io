# Editor\_SaveFileA

儲存文字到一個指定的檔案中。檔案名稱被指定為一個 ANSI 字串。您能直接用該內嵌函式或明確地傳送
[EE\_SAVE\_FILEA](../message/ee_save_filea) 訊息。

```cpp
BOOL Editor_SaveFileA( HWND hwnd, BOOL bReplace, LPSTR szFileName );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`bReplace`

指定 TRUE 如果文字用一個指定的名稱儲存，並且 EmEditor 保留該檔案名。另外，顯示在 EmEditor 視窗上的標題也會被改變。指定 FALSE 如果儲存了該文字的副本，並且 EmEditor 所保留的檔案名稱將不會被改變。

`szFileName`

用位元指定一個完整的路徑檔案名稱。如果此參數為 NULL，會顯示 **另存新檔** 對話方塊，提示使用者輸入檔案名稱。

## 返回值

如果訊息成功，返回值不是零。如果訊息不成功，返回值是零。

## 支援版本

支援 EmEditor Professional 3.00 或之後的版本。
