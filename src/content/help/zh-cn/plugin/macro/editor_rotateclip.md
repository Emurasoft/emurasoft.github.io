# Editor\_RotateClip

轮换剪贴板记录中的项。剪贴板的内容会被新的第一项替换。你能直接用该内联函数或明确地发送 [EE\_CLIP\_HISTORY](../message/ee_clip_history) 消息。

```cpp
UINT Editor_RotateClip( HWND hwnd, int iDirection );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`iDirection`

指定旋转的方向。如果此值为正，第一个（最新的）条目会移动到剪贴板记录的末尾。如果此值为负，最后一个条目会移动到前面。如果此值为 0，剪贴板记录不会改变。

## 返回值

如果成功的话，返回值是 1。如果剪贴板记录为空或 `iDirection` 为 0，返回值是 -1。

## 支持版本

支持 EmEditor 9.00 或之后的版本。
