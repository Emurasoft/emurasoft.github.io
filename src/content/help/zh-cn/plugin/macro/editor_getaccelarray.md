# Editor\_GetAccelArray

检索快捷键的数组。你能直接用该内联函数或明确地发送 [EE\_GET\_ACCEL\_ARRAY](../message/ee_get_accel_array) 消息。

```cpp
UINT Editor_GetAccelArray( HWND hwnd, ACCEL* pAccel, UINT nBufSize );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nBufSize`

以 ACCEL 的个数指定接收快捷键数组的缓冲区的大小。如果小于所需的大小，则不会复制任何内容。如果为 0，`pAccel` 可以为 NULL。

`pAccel`

指定指向接收 ACCEL 结构数组的缓冲区的指针。

## 返回值

返回值是接收快捷键数组所需的缓冲区大小（以 ACCEL 的个数为单位）。

## 示例

下面的示例显示配置中使用 CTRL 键的快捷键的数量。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT nSize = Editor_GetAccelArray( hwndView, NULL, 0 );
	std::vector<ACCEL> aAccel( nSize );
	Editor_GetAccelArray( hwndView, aAccel.data(), nSize );
	int nCount = 0;
	for( const ACCEL& accel : aAccel ){
		if( accel.fVirt & FCONTROL )  nCount++;
	}
	WCHAR sz[80];
	swprintf_s( sz, L"%d shortcut keys use the CTRL key.", nCount );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 7.00 或之后的版本。
