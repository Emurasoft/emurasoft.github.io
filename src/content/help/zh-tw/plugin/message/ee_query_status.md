# EE\_QUERY\_STATUS

查詢命令的狀態，無論命令是否被啟用，也不管命令是否處於被選取的狀態。您能明確地傳送該訊息或用 [Editor\_QueryStatus](../macro/editor_querystatus) 內嵌函式。

```cpp
EE_QUERY_STATUS
wParam = (WPARAM) (UINT) nCmdID;
lParam = (LPARAM) (BOOL*) pbChecked;
```

## 參數

`nCmdID`

狀態被查詢的命令的識別碼。請參考
[命令 ID](../cmdid/index)。

`pbChecked`

指標指向一個接收勾選狀態的變數 (TRUE 表示所選命令已被選取，FALSE 則表示所選命令沒有被勾選) 。這個參數不能是 NULL。如果是 NULL，返回值是零。

## 返回值

如果命令被啟用，返回值就不是零。如果命令沒有被啟用，返回值是零。
