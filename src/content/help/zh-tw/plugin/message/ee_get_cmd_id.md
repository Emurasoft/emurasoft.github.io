# EE\_GET\_CMD\_ID

獲得外掛程式命令 ID。您能明確地發送該消息或用 [Editor\_GetCmdID](../macro/editor_getcmdid)
內嵌函式。

```cpp
EE_GET_CMD_ID
wParam = 0;
lParam = (LPARAM) (HINSTANCE) hInstance
```

## 參數

`hInstance`

指定外掛程式的執行個體控制代碼。

## 返回值

返回命令 ID 來執行該外掛程式。
