# Editor\_GetRef

지정한 플러그 인의 참조 수를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_REF](../message/ee_get_ref) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
int Editor_GetRef( HWND hwnd, ATOM atom );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`atom`

플러그 인 파일 이름(예: `WordCount.dll`)의 전역 아톰(`GlobalAddAtom`)을 지정합니다. 플러그 인이 PlugIns 폴더 바로 아래에 없으면 이 폴더를 기준으로 한 상대 경로를 사용하십시오.

## 반환 값

반환 값은 지정한 플러그 인의 참조 수입니다. 반환 값이 0 이하이면 지정한 플러그 인을 EmEditor에서 안전하게 언로드할 수 있습니다.

## 예시

다음 예시는 **단어 개수** 플러그 인의 참조 수를 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const ATOM atom = GlobalAddAtomW( L"WordCount.dll" );
	if( atom == 0 )  return;
	WCHAR sz[80];
	swprintf_s( sz, L"Reference number: %d", Editor_GetRef( hwndView, atom ) );
	GlobalDeleteAtom( atom );
	Editor_SetStatusW( hwndView, sz );
}
```
