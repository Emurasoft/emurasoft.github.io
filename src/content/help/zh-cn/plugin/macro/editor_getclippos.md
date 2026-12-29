# Editor\_GetClipPos

检索剪贴板记录中的当前位置。你能直接用该内联函数或明确地发送 [EE\_CLIP\_HISTORY](../message/ee_clip_history)
消息。

```cpp
int Editor_GetClipPos( HWND hwnd );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

## 返回值

返回值是剪贴板记录中的当前位置。如果消息失败，返回值是 -1。

## 示例

下面的示例显示 **循环剪贴板上的字符串** 命令接下来要插入的条目的位置。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"Position: %d", Editor_GetClipPos( hwndView ) );
	Editor_SetStatusW( hwndView, sz );
}
```

## 支持版本

支持 EmEditor 9.00 或之后的版本。
