# Editor\_Release

递减插件的引用计数。你能直接用该内联函数或明确地发送 [EE\_RELEASE](../message/ee_release) 消息。

```cpp
int Editor_Release( HWND hwnd, HINSTANCE hInstance );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`hInstance`

指定插件的实例句柄。

## 返回值

返回值是递减之后插件的引用计数。如果返回值小于或等于零，指定的插件可以安全地从 EmEditor 上被卸载。
