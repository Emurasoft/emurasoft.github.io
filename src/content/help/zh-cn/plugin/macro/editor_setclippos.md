# Editor\_SetClipPos

在剪贴板记录上设置当前位置。你能直接用该内联函数或明确地发送 [EE\_CLIP\_HISTORY](../message/ee_clip_history)
消息。

```cpp
UINT Editor_SetClipPos( HWND hwnd, int iPos );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`iPos`

在剪贴板记录上指定新位置。

## 返回值

返回值是剪贴板记录中的新位置。如果消息失败，返回值是 -1。

## 示例

下面的示例插入剪贴板历史记录的第二个条目。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( Editor_SetClipPos( hwndView, 1 ) == 1 ){   // 第一个条目为 0
		Editor_ExecCommand( hwndView, EEID_PASTE_HISTORY );
	}
}
```

## 支持版本

支持 EmEditor 9.00 或之后的版本。
