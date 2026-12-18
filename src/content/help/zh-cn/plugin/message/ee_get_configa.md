# EE\_GET\_CONFIGA

检索所所选的配置名称为 ANSI 字符串。你能明确地发送该消息或用 [Editor\_DocGetConfigA](../macro/editor_docgetconfiga) 内联函数或
[Editor\_GetConfigA](../macro/editor_getconfiga) 内联函数。

```cpp
EE_GET_CONFIGA
wParam = MAKEWPARAM(0, (iDoc)+1);
lParam = (LPARAM) (LPSTR) szConfigName;
```

## 参数

`iDoc`

指定目标文档的索引。应当在 wParam 的高字处指定一个以 1 为基准的索引。如果 wParam 的高字处指定了 0，那么当前活动的文档就会成为目标文档。

`szConfigName`

指定会接收配置名称的一个缓冲区。缓冲区大小必须至少是 MAX\_CONFIG\_NAME 所标示的字节数。

## 返回值

不使用返回值。
