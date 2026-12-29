# EP\_USE\_DROPPED\_FILES

查询插件是否要使用被拖放的文件。

```
EP_USE_DROPPED_FILES
hwnd = hwndView;
wParam = 0;
lParam = 0;
```

## 参数

`hwndView`

EmEditor 视图的窗口句柄。

## 返回值

如果返回值是 TRUE，EmEditor 不会打开被拖放的文件。

如果使用[框架](../framework/index)，收到此消息时会调用类中的函数 `UseDroppedFiles`。有关示例，请参阅[处理拖放的文件 (教程)](../tutorial/dropped_files)。

## 支持版本

支持 EmEditor 8.00 或之后的版本。
