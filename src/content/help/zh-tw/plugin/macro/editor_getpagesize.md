# Editor\_GetPageSize

檢索頁面大小。您能直接用該內嵌函式或明確地發送
[EE\_GET\_PAGE\_SIZE](../message/ee_get_page_size)
消息。

```cpp
void Editor_GetPageSize( HWND hwnd, SIZE_PTR* psizePage );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`psizePage`

指標至一個會接收頁面大小的 [SIZE\_PTR 結構](../structure/size_ptr)。頁面大小是一組由在目前的 EmEditor 視窗大小中可以顯示的行數以及列數構成的數字。

## 返回值

不使用返回值。
