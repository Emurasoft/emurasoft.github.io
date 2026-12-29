# 설정 저장 (튜토리얼)

프레임워크에는 플러그 인의 설정을 EmEditor의 설정과 함께 저장하는 함수가 있습니다. {{win}}

## 숫자와 문자열을 저장하려면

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

마지막 매개 변수는 기본값입니다. 플러그 인이 값을 저장하기 전에는 이 값이 사용됩니다.

EmEditor는 설정을 레지스트리에 저장하며, [INI 파일](../../features/portable)을 사용하는 경우에는 `eePlugins.ini` 파일에 저장합니다. 설정은 DLL의 이름으로 다른 플러그 인의 설정과 구분됩니다. DLL의 이름을 바꾸면 이전 설정을 찾을 수 없습니다.

## 구조체를 저장하려면

```cpp
struct CSettings {
	DWORD nVersion;
	int nWidth;
	BOOL bShow;
};

void CMyFrame::OnCommand( HWND hwndView )
{
	CSettings s = { 1, 200, TRUE };   // 기본값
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

맨 앞에 버전 번호를 넣고 크기를 확인하십시오. 그러면 새 버전의 플러그 인이 이전 데이터를 잘못 읽지 않습니다.

## 설정을 삭제하려면

`EraseEntry( L"Name" )`은 값 하나를 삭제하고, `EraseProfile()`은 플러그 인의 모든 설정을 삭제합니다.

## 설정이 저장되지 않으면

헤더 파일에서 `VERIFY`의 정의를 확인하십시오. 설정을 쓰는 함수가 이 매크로를 사용합니다. 릴리스 빌드에서는 `#define VERIFY(f) _ASSERTE(f)`가 호출을 제거합니다. 올바른 정의는 [첫 번째 플러그 인 (튜토리얼)](first_plugin)에 있습니다.

## 참조

- [속성 대화 상자 (튜토리얼)](dialog)
- [Editor\_RegSetValue](../macro/editor_regsetvalue)
- [프레임워크 함수](../framework/index)
- [EmEditor의 설정 (튜토리얼)](editor_settings)
- [EP\_SYNC\_NOW](../plugin_message/ep_sync_now)
