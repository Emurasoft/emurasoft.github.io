# 設定を保存する (チュートリアル)

フレームワークには、プラグインの設定を EmEditor の設定と一緒に保存する関数があります。 {{win}}

## 数値と文字列を保存する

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

最後のパラメーターは既定値です。プラグインが値を保存するまで、この値が使用されます。

EmEditor は、設定をレジストリに保存します。[INI ファイル](../../features/portable)を使用している場合は、`eePlugins.ini` ファイルに保存します。ほかのプラグインの設定とは、DLL の名前で区別されます。DLL の名前を変更すると、以前の設定は見つからなくなります。

## 構造体を保存する

```cpp
struct CSettings {
	DWORD nVersion;
	int nWidth;
	BOOL bShow;
};

void CMyFrame::OnCommand( HWND hwndView )
{
	CSettings s = { 1, 200, TRUE };   // 既定値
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

構造体の先頭にバージョン番号を置き、サイズも確認してください。こうすると、プラグインの新しいバージョンが古いデータを誤って読み込むことがありません。

## 設定を削除する

`EraseEntry( L"Name" )` は 1 つの値を削除し、`EraseProfile()` はプラグインのすべての設定を削除します。

## 設定が保存されない場合は

ヘッダー ファイルの `VERIFY` の定義を確認してください。設定を書き込む関数は、これを使用します。`#define VERIFY(f) _ASSERTE(f)` と定義すると、リリース ビルドでは呼び出し自体がなくなります。正しい定義については、[最初のプラグインを作成する (チュートリアル)](first_plugin)を参照してください。

## 関連項目

- [プロパティのダイアログ ボックスを作成する (チュートリアル)](dialog)
- [Editor\_RegSetValue](../macro/editor_regsetvalue)
- [フレームワークの関数](../framework/index)
- [EmEditor の設定を取得、変更する (チュートリアル)](editor_settings)
- [EP\_SYNC\_NOW](../plugin_message/ep_sync_now)
