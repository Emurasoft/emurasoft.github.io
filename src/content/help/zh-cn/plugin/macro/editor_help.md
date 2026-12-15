# Editor\_Help

显示帮助中的指定页面。你能直接用该内联函数或明确地发送 [EE\_HELP](../message/ee_help)
消息。

```cpp
void Editor_Help( HWND hwnd, LPCWSTR szPageURL );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`szPageURL`

指定要显示的帮助页面的 URL。

## 返回值

不使用返回值。

## 支持版本

支持 EmEditor 7.00 或之后的版本。
