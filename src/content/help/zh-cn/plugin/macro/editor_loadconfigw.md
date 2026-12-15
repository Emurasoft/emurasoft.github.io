# Editor\_LoadConfigW

重新载入由一个 Unicode 字符串指定名称的配置。你能直接用该内联函数或明确地发送 [EE\_LOAD\_CONFIGW](../message/ee_load_configw) 消息。

```cpp
BOOL Editor_LoadConfigW( HWND hwnd, LPCWSTR szConfigName );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`szConfigName`

指定要重新载入的配置名称。

## 返回值

如果指定的配置存在，返回值是 TRUE。否则，返回值是 FALSE。
