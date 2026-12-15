# Editor\_GetConfigW

将所选配置名称检索为 Unicode 字符串。你能直接用该内联函数或明确地发送 [EE\_GET\_CONFIGW](../message/ee_get_configw) 消息。

```cpp
void Editor_GetConfigW( HWND hwnd, LPWSTR szConfigName );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`szConfigName`

指定会接收配置名称的一个缓冲区。缓冲区大小必须至少是 MAX\_CONFIG\_NAME 所标示的单词数。

## 返回值

不使用返回值。
