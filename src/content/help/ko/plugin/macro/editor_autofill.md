# Editor\_AutoFill

CSV 문서에서 자동 채우기 또는 빠른 채우기 작업을 수행합니다. 이 인라인 함수를 사용하거나 [EE\_AUTOFILL](../message/ee_autofill) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
HRESULT Editor_AutoFill( HWND hwnd, AUTOFILL_INFO* pInfo );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pInfo`

[AUTOFILL\_INFO](../structure/autofill_info) 구조체에 대한 포인터입니다.

## 반환 값

메시지가 성공하면 반환 값은 다음 값의 조합일 수 있습니다. 반환 값 0은 자동 채우기 또는 빠른 채우기 작업을 완료할 패턴을 감지하지 못했음을 의미합니다. 음수 값은 메시지가 실패했음을 의미합니다. 문서가 CSV 셀 선택 모드여야 합니다. 그렇지 않으면 반환 값은 E\_FAIL입니다. `pInfo`가 NULL이거나 `cbSize` 멤버가 올바르지 않으면 반환 값은 E\_INVALIDARG입니다. 빠른 보기 모드에서는 반환 값이 E\_NOTIMPL입니다.

| 값 | 의미 |
| --- | --- |
| S\_FILL\_COPY | 원본 범위의 값을 대상 범위로 복사하며, 필요하면 반복합니다. |
| S\_FILL\_SERIES | 원본 범위의 값을 연속 데이터로 대상 범위까지 확장합니다. |
| S\_FILL\_FLASH | 빠른 채우기 작업을 수행합니다. 즉, 감지된 패턴에 따라 원본 범위의 값을 대상 범위로 확장합니다. 이 플래그는 세로 방향에서만 유효합니다. |

## 예시

다음 예시는 CSV 문서에서 2번째부터 6번째까지의 줄의 첫 번째 열을 첫 번째 셀에서 시작하는 연속 데이터로 채웁니다. 문서가 셀 선택 모드여야 합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Info( hwndView, EI_SET_CELL_MODE, TRUE );
	AUTOFILL_INFO ai = { 0 };
	ai.cbSize = sizeof( ai );
	ai.ptSrcCellStart = { 0, 0 };
	ai.ptSrcCellEnd = { 0, 0 };
	ai.ptDestCellStart = { 0, 1 };
	ai.ptDestCellEnd = { 0, 5 };
	ai.dwFlags = FLAG_FILL_SERIES;
	ai.nIncrement = 1;
	Editor_AutoFill( hwndView, &ai );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor 버전 17.5 이상에서 지원됩니다.
