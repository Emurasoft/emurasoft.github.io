# EP\_SYNC\_NOW

동기화 기능이 지원되는 경우 플러그 인에 지금 동기화하도록 지시합니다.

EmEditor는 사용자 지정의 [**동기화** 페이지](../../dlg/customize/sync/index)에서 **지원하는 플러그인 포함**이 선택된 경우에만 이 메시지를 보냅니다. SYNC\_FLAG\_SEND는 사용자가 **지금 전송**을 클릭할 때와 Windows가 절전 모드로 들어갈 때 옵니다. SYNC\_FLAG\_RECEIVE는 사용자가 설정한 간격마다, Windows가 절전 모드에서 깨어날 때, 그리고 사용자가 **지금 받기**를 클릭할 때 옵니다. 플러그 인의 설정이 변경되거나 EmEditor가 종료될 때는 이 메시지가 오지 않습니다. 변경 내용을 다른 컴퓨터에 바로 반영해야 하는 경우에는 사용자가 설정을 변경할 때도 파일에 쓰십시오.

```
EP_SYNC_NOW
hwnd = hwndView;
wParam = nFlags;
lParam = 0;
```

## 매개 변수

`hwndView`

활성 EmEditor 보기의 창 핸들입니다.

`nFlags`

이 플래그에는 다음 값의 조합을 포함할 수 있습니다. SYNC\_FLAG\_SEND와 SYNC\_FLAG\_RECEIVE는 동시에 지정할 수 없습니다.

| 값 | 의미 |
| --- | --- |
| SYNC\_FLAG\_SEND | 플러그 인은 설정을 보내야 합니다. |
| SYNC\_FLAG\_RECEIVE | 플러그 인은 설정을 받아야 합니다. |
| SYNC\_FLAG\_FORCE | SYNC\_FLAG\_RECEIVE와 함께 지정하면 설정 파일의 타임스탬프가 오래되었더라도 플러그 인은 설정을 받아야 합니다. SYNC\_FLAG\_SEND와 함께 지정하면 동기화 폴더의 설정이 더 새롭더라도 플러그 인은 설정을 보내야 합니다. |
| SYNC\_FLAG\_REFRESH\_UI | 플러그 인은 설정을 받은 후 UI를 업데이트해야 합니다. |

## 반환 값

반환 값은 무시됩니다.

[프레임워크](../framework/index)를 사용하는 경우에는 이 메시지가 오면 클래스의 `SyncNow` 함수가 호출됩니다.

## 예시

다음 예시는 `Interval` 설정을 다른 컴퓨터와 공유합니다. 설정을 동기화 폴더에 있는 자체 파일에 쓰고, 그 파일에서 읽습니다. [EI\_GET\_SYNC](../message/ee_info)는 폴더와 사용자가 허용한 방향을 반환합니다. 클래스에는 `LRESULT SyncNow( HWND hwnd, UINT nFlags );` 줄을 추가하십시오.

```cpp
LRESULT CMyFrame::SyncNow( HWND hwnd, UINT nFlags )
{
	WCHAR szFolder[MAX_PATH] = { 0 };
	const LRESULT nSync = Editor_Info( hwnd, EI_GET_SYNC, (LPARAM)szFolder );   // 동기화 폴더와 사용자가 허용한 방향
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

## 버전

버전 20.9 이상에서 지원됩니다.
