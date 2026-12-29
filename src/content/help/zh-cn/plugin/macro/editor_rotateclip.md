# Editor\_RotateClip

轮换剪贴板记录中的项。剪贴板的内容会被新的第一项替换。你能直接用该内联函数或明确地发送 [EE\_CLIP\_HISTORY](../message/ee_clip_history) 消息。

在 26.5.3 及更早的版本中，请不要使用此函数。它会损坏被移动条目的文本，EmEditor 可能会意外关闭。请改用 CI\_MOVE\_CLIP 发送 [EE\_CLIP\_HISTORY](../message/ee_clip_history)，如下面的示例所示。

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

## 示例

下面的示例插入剪贴板历史记录的第一个条目，并使用 CI\_MOVE\_CLIP 将其移到末尾。再次运行插件时，会插入下一个条目。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	UINT nFlags = 0;
	const UINT nSize = Editor_GetClip( hwndView, NULL, 0, 0, &nFlags );
	if( nSize == (UINT)-1 )  return;   // 历史记录为空
	std::vector<WCHAR> buf( nSize );
	nFlags = 0;
	Editor_GetClip( hwndView, buf.data(), nSize, 0, &nFlags );
	Editor_InsertW( hwndView, ( std::wstring( buf.data() ) + L"\n" ).c_str(), true );

	UINT nCount = 1;   // 条目的数量
	while( Editor_GetClip( hwndView, NULL, 0, nCount, &nFlags ) != (UINT)-1 )  nCount++;
	CLIP_INFO ci = { 0 };
	ci.cbSize = sizeof( ci );
	ci.nAction = CI_MOVE_CLIP;
	ci.iPos = 0;   // 从第一个位置
	ci.nFlags = nCount - 1;   // 到最后一个位置
	SendMessage( hwndView, EE_CLIP_HISTORY, 0, (LPARAM)&ci );
}
```

## 支持版本

支持 EmEditor 9.00 或之后的版本。
