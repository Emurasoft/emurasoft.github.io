# Editor\_LoadConfigW

重新载入由一个 Unicode 字符串指定名称的配置。你能直接用该内联函数或明确地发送 [EE\_LOAD\_CONFIGW](../message/ee_load_configw) 消息。

使用 `WriteProfileBinary` 更改配置的属性之后，请使用此功能重新载入配置。这样，EmEditor 的所有窗口都会使用新的设置。有关示例，请参阅[EmEditor 的设置 (教程)](../tutorial/editor_settings)。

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
