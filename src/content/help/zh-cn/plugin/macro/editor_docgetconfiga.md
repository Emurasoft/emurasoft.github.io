# Editor\_DocGetConfigA

以 ANSI 字符串的形式检索指定文档所选的配置名称。你能直接用该内联函数或明确地发送 [EE\_GET\_CONFIGA](../message/ee_get_configa) 消息。

```cpp
void Editor_DocGetConfigA( HWND hwnd, int iDoc, LPSTR szConfigName );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`iDoc`

指定目标文档的标签页的索引（从零开始）。如果该标签页的拆分窗口中有两个文档，则以活动文档为目标。如果指定值为 -1，当前活动文档会被设为目标文档。

`szConfigName`

指定会接收配置名称的一个缓冲区。缓冲区大小必须至少是 MAX\_CONFIG\_NAME 字节。

## 返回值

不使用返回值。

## 支持版本

支持 EmEditor 5.00 或之后的版本。
