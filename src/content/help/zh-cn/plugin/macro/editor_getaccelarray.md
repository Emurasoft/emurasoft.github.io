# Editor\_GetAccelArray

检索快捷键的数组。你能直接用该内联函数或明确地发送 [EE\_GET\_ACCEL\_ARRAY](../message/ee_get_accel_array) 消息。

```cpp
UINT Editor_GetAccelArray( HWND hwnd, ACCEL* pAccel, UINT nBufSize );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nBufSize`

在会检索快捷键数列的 ACCEL 中，指定缓冲区的大小。

`pAccel`

指定指针指向检索 ACCEL 结构数列的缓冲区。

## 返回值

返回值是在用来接收快捷键数列的 ACCEL 中的缓冲区大小。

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
