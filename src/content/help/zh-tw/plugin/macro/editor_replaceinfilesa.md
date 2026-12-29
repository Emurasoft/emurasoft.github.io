# Editor\_ReplaceInFilesA

在指定位置的多個檔案中搜尋一個 ANSI 字串。您能直接用該內嵌函式或明確地傳送 [EE\_REPLACE\_IN\_FILESA message](../message/ee_replace_in_filesa).

```cpp
BOOL Editor_ReplaceInFilesA( HWND hwnd, GREP_INFOA* pGrepInfo );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pGrepInfo`

指定一個指標至 [GREP\_INFOA 結構](../structure/grep_infoa)。

## 返回值

如果成功，返回 TRUE。如果使用者中止或發生錯誤，返回 FALSE。

## 支援版本

支援 EmEditor 4.02 或之後的版本。
