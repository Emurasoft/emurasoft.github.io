# STRING\_BUF

[EE\_INFO 메시지](../message/ee_info)에서 사용됩니다.

```cpp
typedef struct _STRING_BUF {
	LPWSTR pBuf;
	UINT cchBuf;
} STRING_BUF;
```

## 멤버

`pBuf`

문자열을 받을 버퍼를 지정합니다.

`cchBuf`

버퍼의 크기를 문자 단위로 지정합니다.

## 예시

메시지를 보내기 전에 `pBuf`와 `cchBuf`를 설정하십시오. 버퍼는 전체 경로가 들어갈 만큼 커야 합니다. EI\_GET\_FILE\_NAME\_EX의 경우 EmEditor는 필요한 크기를 반환하지 않으므로 32768자 크기의 버퍼를 사용하십시오. EI\_GET\_TITLE의 경우 먼저 lParam을 0으로 설정한 메시지를 보내 필요한 크기를 가져오십시오. 다음 예시는 문서의 경로를 상태 표시줄에 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::vector<WCHAR> buf( 32768 );   // MAX_PATH보다 긴 경로도 가져올 수 있음
	STRING_BUF sb = { buf.data(), (UINT)buf.size() };
	Editor_Info( hwndView, EI_GET_FILE_NAME_EX, (LPARAM)&sb );
	Editor_SetStatusW( hwndView, buf.data() );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

버전 20.6 이상에서 지원됩니다.
