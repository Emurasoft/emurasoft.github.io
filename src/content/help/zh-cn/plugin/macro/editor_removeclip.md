# Editor\_RemoveClip

在剪贴板记录上的指定位置处删除文本。你能直接用该内联函数或明确地发送 [EE\_CLIP\_HISTORY](../message/ee_clip_history)
消息。

```cpp
UINT Editor_RemoveClip( HWND hwnd, UINT iPos, UINT nFlags );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`iPos`

指定剪贴板记录上的位置。

`nFlags`

指定下列值之一。如果 `iPos` 为 0，剪贴板的内容也会被剪贴板记录的第一项替换。要避免这种情况，请组合 CI\_FLAG\_NO\_UPDATE\_REAL\_CLIP。

| 值 | 含义 |
| --- | --- |
| SEL\_TYPE\_CHAR | 从剪贴板记录中删除该条目。 |
| SEL\_TYPE\_LINE | 如果该条目是文本行，则将其更改为标准文本。不删除该条目。 |
| SEL\_TYPE\_BOX | 如果该条目是文本的垂直选区，则将其更改为标准文本。不删除该条目。 |

## 返回值

返回值是剪贴板记录上文本被删除的位置。如果消息没有成功，返回值是 -1。

## 示例

下面的示例删除剪贴板历史记录的所有条目。剪贴板本身的内容不变。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	while( Editor_RemoveClip( hwndView, 0, SEL_TYPE_CHAR | CI_FLAG_NO_UPDATE_REAL_CLIP ) != (UINT)-1 ){
	}
	Editor_SetStatusW( hwndView, L"The Clipboard history is empty." );
}
```

## 支持版本

支持 EmEditor 9.00 或之后的版本。
