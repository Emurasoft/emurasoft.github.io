# 儲存設定 (教學)

框架提供了一些函式，可以將外掛程式的設定與 EmEditor 的設定儲存在一起。 {{win}}

## 儲存數字和字串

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

最後一個參數是預設值。在外掛程式儲存值之前，會使用這個預設值。

EmEditor 會將設定儲存在登錄中。如果 EmEditor 使用 [INI 檔案](../../features/portable)，則會儲存在 `eePlugins.ini` 檔案中。DLL 的名稱會將您的設定與其他外掛程式的設定區分開來。如果您重新命名 DLL，就找不到舊的設定。

## 儲存結構

```cpp
struct CSettings {
	DWORD nVersion;
	int nWidth;
	BOOL bShow;
};

void CMyFrame::OnCommand( HWND hwndView )
{
	CSettings s = { 1, 200, TRUE };   // 預設值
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

請在開頭放置版本號碼，並檢查大小。這樣一來，新版本的外掛程式就不會誤讀舊的資料。

## 刪除設定

`EraseEntry( L"Name" )` 會刪除一個值，`EraseProfile()` 則會刪除外掛程式的所有設定。

## 如果設定沒有儲存

請檢查標頭檔中 `VERIFY` 的定義。寫入設定的函式會使用它。在發行組建中，`#define VERIFY(f) _ASSERTE(f)` 會移除該呼叫。如需正確的定義，請參閱[您的第一個外掛程式 (教學)](first_plugin)。

## 另請參閱

- [屬性的對話方塊 (教學)](dialog)
- [Editor\_RegSetValue](../macro/editor_regsetvalue)
- [框架函式](../framework/index)
- [EmEditor 的設定 (教學)](editor_settings)
- [EP\_SYNC\_NOW](../plugin_message/ep_sync_now)
