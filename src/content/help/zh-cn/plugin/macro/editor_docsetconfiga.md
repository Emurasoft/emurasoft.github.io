# Editor\_DocSetConfigA

把指定文档变更为一个用 ANSI 字符串指定的配置。你能直接用该内联函数或明确地发送 [EE\_SET\_CONFIGA](../message/ee_set_configa) 消息。

```cpp
BOOL Editor_DocSetConfigA( HWND hwnd, int iDoc, LPSTR szConfigName );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`iDoc`

指定目标文档的标签页的索引（从零开始）。如果该标签页的拆分窗口中有两个文档，则以活动文档为目标。如果指定值为 -1，当前活动文档会被设为目标文档。

`szConfigName`

用 ANSI 字符串指定一个配置。

## 返回值

如果指定的配置存在并被选择，返回值是 TRUE。否则，返回值是 FALSE。

## 支持版本

支持 EmEditor 5.00 或之后的版本。
