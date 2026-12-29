# EE\_SAVE\_FILEW

儲存文字到一個指定的檔案中。檔案名稱被指定為一個 Unicode 字串。您能明確地傳送該訊息或用
[Editor\_SaveFileW](../macro/editor_savefilew) 內嵌函式或 [Editor\_DocSaveFileW](../macro/editor_docsavefilew) 內嵌函式。

```cpp
EE_SAVE_FILEW
wParam = MAKEWPARAM( bReplace, (iDoc)+1 );
lParam = (LPARAM) (LPWSTR) szFileName;
```

## 參數

`iDoc`

指定目標文件的索引。應當指定一個從 1 開始的索引在 wParam 的高字處。如果 wParam 的高字處指定了 0，那麼目前使用中的文件就會成為目標文件。

`bReplace`

如果要以指定的名稱儲存文字，請指定 TRUE。EmEditor 所保留的檔案名稱以及顯示在 EmEditor 視窗上的標題會被改變。如果要儲存文字的副本，請指定 FALSE。EmEditor 所保留的檔案名稱不會被改變。

`szFileName`

指定一個完整的路徑檔案名稱。如果該參數為 NULL，會用 **另存新檔** 對話方塊提示使用者輸入檔案名稱。

## 返回值

如果訊息成功，返回值不是零。如果訊息不成功，返回值是零。
