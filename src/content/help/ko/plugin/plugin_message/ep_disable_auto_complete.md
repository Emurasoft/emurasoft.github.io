# EP\_DISABLE\_AUTO\_COMPLETE

괄호/따옴표 자동 완성 기능을 사용하지 않도록 할지 여부를 조회합니다. 이 기능은 구성 속성의 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index)에 있는 **괄호/따옴표 자동 완성** 체크 박스로 정의됩니다.

```
EP_DISABLE_AUTO_COMPLETE
hwnd = hwndView;
wParam = 0;
lParam = 0;
```

## 매개 변수

`hwndView`

EmEditor 보기의 창 핸들입니다.

## 반환 값

자동 완성 기능을 사용하지 않도록 해야 하면 TRUE를, 자동 완성 기능을 허용하면 FALSE를 반환해야 합니다.

[프레임워크](../framework/index)를 사용하는 경우에는 이 메시지가 오면 클래스의 `DisableAutoComplete` 함수가 호출됩니다.

## 예시

다음 예시는 확장자가 `txt`인 파일에서 괄호와 따옴표의 자동 완성을 끕니다.

```cpp
BOOL CMyFrame::DisableAutoComplete( HWND hwndView )
{
	WCHAR szPath[MAX_PATH] = { 0 };
	Editor_Info( hwndView, EI_GET_FILE_NAMEW, (LPARAM)szPath );
	const size_t cch = wcslen( szPath );
	return cch > 4 && _wcsicmp( szPath + cch - 4, L".txt" ) == 0;
}
```

## 버전

버전 9.00 이상에서 지원됩니다.
