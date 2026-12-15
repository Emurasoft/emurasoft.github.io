# Editor\_DocSetConfigW

把指定文档变更为一个用 Unicode 字符串指定的配置。你能直接用该内联函数或明确地发送 [EE\_SET\_CONFIGW](../message/ee_set_configw) 消息。

```cpp
BOOL Editor_DocSetConfigW( HWND hwnd, int iDoc, LPWSTR szConfigName );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`iDoc`

指定目标文档的索引。如果指定值为 -1，当前活动文档会被设为目标文档。

`szConfigName`

用 Unicode 字符串指定一个配置。

## 返回值

如果指定的配置存在并被选择，返回值是 TRUE。否则，返回值是 FALSE。

## 支持版本

支持 EmEditor 5.00 或之后的版本。
