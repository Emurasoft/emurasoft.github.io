# Editor\_RearrangeColumns

CSV 열을 재정렬합니다. 이 인라인 함수를 사용하거나 [EE\_REARRANGE\_COLUMNS](../message/ee_rearrange_columns) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
HRESULT Editor_RearrangeColumns( HWND hwnd, UINT nColumnArraySize, const int* piColumn );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nColumnArraySize`

`piColumn` 매개 변수에 지정한 열의 수를 지정합니다.

`piColumn`

재정렬할 열의 순서를 나타내는 정수 배열을 지정합니다. 예를 들어 "0, 2, 4"는 결과에 원래 CSV 문서의 첫 번째, 세 번째, 다섯 번째 열이 포함됨을 나타냅니다.

## 반환 값

반환 값은 HRESULT입니다. 메시지가 성공하면 반환 값은 S\_OK (0)입니다. 메시지가 실패하면 반환 값은 오류 값입니다. 빠른 보기에서는 편집이 사용 가능하지 않으면 반환 값은 E\_NOTIMPL입니다. 지정한 열 중 하나라도 없는 줄이 있으면 메시지가 실패합니다. 버전 26.5.3 이하에서는 메시지가 실패했을 때 그 줄 앞의 줄은 이미 재배열되어 있으며, 필터를 사용하는 경우 숨겨진 줄도 변경됩니다.

## 예시

다음 예시는 CSV 문서에서 세 번째, 첫 번째, 두 번째 열만 이 순서로 남깁니다. 열 번호는 0부터 시작합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int aColumns[] = { 2, 0, 1 };
	Editor_RearrangeColumns( hwndView, _countof( aColumns ), aColumns );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

버전 22.1 이상에서 지원됩니다.
