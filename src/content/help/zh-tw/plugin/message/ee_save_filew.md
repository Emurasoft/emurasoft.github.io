# EE\_SAVE\_FILEW

保存文本到一個指定的檔案中。檔案名稱被指定為一個 Unicode 字符串。您能明確地發送該消息或用
[Editor\_SaveFileW](../macro/editor_savefilew) 內嵌函式或 [Editor\_DocSaveFileW](../macro/editor_docsavefilew) 內嵌函式。

```cpp
EE_SAVE_FILEW
wParam = MAKEWPARAM( bReplace, (iDoc)+1 );
lParam = (LPARAM) (LPWSTR) szFileName;
```

## 參數

`iDoc`

指定目標文件的索引。應當指定一個從 1 開始的索引在 wParam 的高字處。如果 wParam 的高字處指定了 0，那么目前使用中的文件就會成為目標文件。

`bReplace`

指定 TRUE 如果文本用一個指定的名稱保存，并且 EmEditor 保留該檔案名。另外，顯示在 EmEditor 視窗上的標題也會被改變。指定 FALSE 如果保存了該文本的副本，并且 EmEditor 所保留的檔案名稱將不會被改變。

`szFileName`

指定一個完整的路徑檔案名稱。如果該參數為 NULL，會用 **另存新檔** 對話方塊提示使用者輸入檔案名稱。

## 返回值

如果消息成功，返回值不是零。如果消息不成功，返回值是零。
