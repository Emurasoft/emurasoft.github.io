# 保存设置 (教程)

框架提供了一些函数，可以将插件的设置与 EmEditor 的设置保存在一起。 {{win}}

## 保存数字和字符串

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	int nCount = GetProfileInt( L"Count", 0 );
	nCount++;
	WriteProfileInt( L"Count", nCount );

	WCHAR szName[100];
	GetProfileString( L"Name", szName, _countof( szName ), L"World" );

	WCHAR sz[200];
	swprintf_s( sz, L"Hello %s! (%d)", szName, nCount );
	Editor_InsertW( hwndView, sz );
}
```

最后一个参数是默认值。在插件保存值之前，会使用该默认值。

EmEditor 将设置保存在注册表中；如果使用 [INI 文件](../../features/portable)，则保存在文件 `eePlugins.ini` 中。你的设置与其他插件的设置通过 DLL 的名称来区分。如果重命名 DLL，将找不到以前的设置。

## 保存结构

```cpp
struct CSettings {
	DWORD nVersion;
	int nWidth;
	BOOL bShow;
};

void CMyFrame::OnCommand( HWND hwndView )
{
	CSettings s = { 1, 200, TRUE };   // 默认值
	CSettings saved;
	if( GetProfileBinary( L"Settings", (LPBYTE)&saved, sizeof( saved ) ) == sizeof( saved ) && saved.nVersion == s.nVersion ){
		s = saved;
	}
	s.nWidth += 10;
	WriteProfileBinary( L"Settings", (LPBYTE)&s, sizeof( s ), false );

	WCHAR sz[80];
	swprintf_s( sz, L"%d ", s.nWidth );
	Editor_InsertW( hwndView, sz );
}
```

请在开头放一个版本号，并检查大小。这样，新版本的插件就不会误读旧数据。

## 删除设置

`EraseEntry( L"Name" )` 删除一个值，`EraseProfile()` 删除该插件的所有设置。

## 如果设置没有保存

请检查头文件中 `VERIFY` 的定义。写入设置的函数会使用它。在发布版本中，`#define VERIFY(f) _ASSERTE(f)` 会去掉该调用。正确的定义请参阅[你的第一个插件 (教程)](first_plugin)。

## 另请参阅

- [属性对话框 (教程)](dialog)
- [Editor\_RegSetValue](../macro/editor_regsetvalue)
- [框架函数](../framework/index)
- [EmEditor 的设置 (教程)](editor_settings)
- [EP\_SYNC\_NOW](../plugin_message/ep_sync_now)
