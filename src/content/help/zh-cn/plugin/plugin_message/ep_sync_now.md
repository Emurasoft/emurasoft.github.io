# EP\_SYNC\_NOW

如果支持同步功能，则指示插件立即同步。

仅当用户在自定义的 [**同步** 页面](../../dlg/customize/sync/index)上选中 **包括支持的插件** 时，EmEditor 才会发送此消息。用户点击 **立即发送** 时以及 Windows 进入睡眠状态时，会收到 SYNC\_FLAG\_SEND。按用户设置的间隔、Windows 从睡眠状态唤醒时以及用户点击 **立即接收** 时，会收到 SYNC\_FLAG\_RECEIVE。插件的设置更改时或 EmEditor 关闭时，不会收到此消息。如果其他电脑必须立即获得更改，请在用户更改设置时也写入该文件。

```
EP_SYNC_NOW
hwnd = hwndView;
wParam = nFlags;
lParam = 0;
```

## 参数

`hwndView`

活动 EmEditor 视图的窗口句柄。

`nFlags`

此标志可以包括以下值的组合。SYNC\_FLAG\_SEND 和 SYNC\_FLAG\_RECEIVE 不能同时指定。

| 值 | 含义 |
| --- | --- |
| SYNC\_FLAG\_SEND | 插件应发送设置。 |
| SYNC\_FLAG\_RECEIVE | 插件应接收设置。 |
| SYNC\_FLAG\_FORCE | 与 SYNC\_FLAG\_RECEIVE 一起使用时，即使设置文件的时间戳很旧，插件也应该接收设置。与 SYNC\_FLAG\_SEND 一起使用时，即使同步文件夹中的设置较新，插件也应该发送设置。 |
| SYNC\_FLAG\_REFRESH\_UI | 插件应在收到设置后更新 UI。 |

## 返回值

返回值被忽略。

如果使用[框架](../framework/index)，收到此消息时会调用类中的函数 `SyncNow`。

## 示例

下面的示例与其他电脑共享设置 `Interval`。它将设置写入同步文件夹中专用的文件，并从该文件读取。[EI\_GET\_SYNC](../message/ee_info) 返回该文件夹以及用户允许的方向。请在类中添加行 `LRESULT SyncNow( HWND hwnd, UINT nFlags );`。

```cpp
LRESULT CMyFrame::SyncNow( HWND hwnd, UINT nFlags )
{
	WCHAR szFolder[MAX_PATH] = { 0 };
	const LRESULT nSync = Editor_Info( hwnd, EI_GET_SYNC, (LPARAM)szFolder );   // 同步文件夹，以及用户允许的方向
	if( nSync == 0 )  return 0;
	const std::wstring strFile = std::wstring( szFolder ) + L"\\MyPlugin.ini";

	if( ( nFlags & SYNC_FLAG_RECEIVE ) && ( nSync & SYNC_SETTINGS_RECEIVE ) ){
		WriteProfileInt( L"Interval", GetPrivateProfileIntW( L"MyPlugin", L"Interval", 10, strFile.c_str() ) );
	}
	if( ( nFlags & SYNC_FLAG_SEND ) && ( nSync & SYNC_SETTINGS_SEND ) ){
		const std::wstring str = std::to_wstring( GetProfileInt( L"Interval", 10 ) );
		WritePrivateProfileStringW( L"MyPlugin", L"Interval", str.c_str(), strFile.c_str() );
	}
	return 0;
}
```

## 版本

支持 Version 20.9 或之后的版本。
