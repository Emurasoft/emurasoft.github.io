# Editor\_AddRef

递增插件的引用计数。你能直接用该内联函数或明确地发送 [EE\_ADD\_REF](../message/ee_add_ref) 消息。

```cpp
int Editor_AddRef( HWND hwnd, HINSTANCE hInstance );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`hInstance`

为插件指定实例句柄。

## 返回值

返回值是插件在递增后的引用计数。如果返回值小于或等于零的话，指定的插件能安全地从 EmEditor 上被卸载。
