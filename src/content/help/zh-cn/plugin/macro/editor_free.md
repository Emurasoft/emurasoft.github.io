# Editor\_Free

释放一个指定的插件。你能直接用该内联函数或明确地发送 [EE\_FREE](../message/ee_free) 消息。

```cpp
BOOL Editor_Free( HWND hwnd, ATOM atom );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`atom`

指定一个指定插件文件名的 atom。

## 返回值

如果插件被释放，返回值是 TRUE。如果插件没有被释放，返回值是 FALSE。
