# EP\_USE\_DROPPED\_FILES

查詢外掛程式是否要使用被拖放的檔案。

```
EP_USE_DROPPED_FILES
hwnd = hwndView;
wParam = 0;
lParam = 0;
```

## 參數

`hwndView`

EmEditor 檢視的視窗控制代碼。

## 返回值

如果返回值是 TRUE，EmEditor 不會開啟被拖放的檔案。

如果使用[框架](../framework/index)，收到此訊息時會呼叫類別中的函式 `UseDroppedFiles`。如需範例，請參閱[拖放的檔案 (教學)](../tutorial/dropped_files)。

## 支援版本

支援 EmEditor 8.00 或之後的版本。
