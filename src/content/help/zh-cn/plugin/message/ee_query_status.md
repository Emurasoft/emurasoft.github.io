# EE\_QUERY\_STATUS

查询命令的状态，即命令是否可用，以及命令是否处于选中状态。你能明确地发送该消息或用 [Editor\_QueryStatus](../macro/editor_querystatus) 内联函数。

```cpp
EE_QUERY_STATUS
wParam = (WPARAM) (UINT) nCmdID;
lParam = (LPARAM) (BOOL*) pbChecked;
```

## 参数

`nCmdID`

状态被查询的命令的标识符。请参考
[命令 ID](../cmdid/index)。

`pbChecked`

指针指向一个接收勾选状态的变量（TRUE 表示命令已被勾选，FALSE 则表示命令没有被勾选）。该参数不能为 NULL。如果为 NULL，返回值是零。

## 返回值

如果命令被启用，返回值就不是零。如果命令没有被启用，返回值是零。
