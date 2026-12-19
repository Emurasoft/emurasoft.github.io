# EE\_SAVE\_FILEA

儲存文字到一個指定的檔案中。檔案名稱被指定為一個 ANSI 字串。您能明確地傳送該訊息或用
[Editor\_SaveFileA](../macro/editor_savefilea) 內嵌函式或 [Editor\_DocSaveFileA](../macro/editor_docsavefilea) 內嵌函式。

```cpp
EE_SAVE_FILEA
wParam = MAKEWPARAM( bReplace, (iDoc)+1 );
lParam = (LPARAM) (LPSTR) szFileName;
```

## 參數

`iDoc`

指定目標文件的索引。應當指定一個從 1 開始的索引在 wParam 的高字處。如果 wParam 的高字處指定了 0，那麼目前使用中的文件就會成為目標文件。

`bReplace`

指定 TRUE 如果文字用一個指定的名稱儲存，並且 EmEditor 保留該檔案名。另外，顯示在 EmEditor 視窗上的標題也會被改變。指定 FALSE 如果儲存了該文字的副本，並且 EmEditor 所保留的檔案名稱將不會被改變。

`szFileName`

指定一個完整的路徑檔案名稱。如果該參數為 NULL，會用 **另存新檔** 對話方塊提示使用者輸入檔案名稱。

## 返回值

如果訊息成功，返回值不是零。如果訊息不成功，返回值是零。

## 支援版本

支援 EmEditor 3.00 或之後的版本。然而，iDoc 參數支援 EmEditor 5.00 或之後的版本。
