# Editor\_GetAccelArray

바로 가기 키의 배열을 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_ACCEL\_ARRAY](../message/ee_get_accel_array) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT Editor_GetAccelArray( HWND hwnd, ACCEL* pAccel, UINT nBufSize );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nBufSize`

바로 가기 키 배열을 받을 버퍼의 크기를 ACCEL 단위로 지정합니다. 필요한 크기보다 작으면 아무것도 복사되지 않습니다. 0이면 `pAccel`은 NULL일 수 있습니다.

`pAccel`

ACCEL 구조체의 배열을 받을 버퍼에 대한 포인터를 지정합니다.

## 반환 값

반환 값은 바로 가기 키 배열을 받는 데 필요한 버퍼의 크기(ACCEL 단위)입니다.

## 예시

다음 예시는 구성의 바로 가기 키 중 CTRL 키를 사용하는 것의 수를 표시합니다.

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

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor 버전 7.00 이상에서 지원됩니다.
