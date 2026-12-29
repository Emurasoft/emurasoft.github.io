# Editor\_Unpivot

CSV 데이터를 평면화하여 열을 행으로 변환합니다. 이 인라인 함수를 사용하거나 [EE\_UNPIVOT](../message/ee_unpivot) 메시지를 명시적으로 보낼 수 있습니다.

결과는 문서의 텍스트를 대체합니다. 머리글이 꺼져 있으면 첫 번째 줄이 머리글로 사용됩니다. 필터가 적용되어 있으면 변환은 수행되지 않습니다.

```cpp
HRESULT Editor_Unpivot( HWND hwnd, LPCWSTR pszSelect, LPCWSTR pszAttrLabel, LPCWSTR pszValueLabel, int nFooter );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pszSelect`

피벗을 해제할 열을 선택하는 문자열을 지정합니다. 예: "2-5", "3-", "1,3,5". 이 필드는 비워 둘 수 없습니다. 열 번호는 1부터 시작합니다. 열의 머리글도 지정할 수 있습니다.

`pszAttrLabel`

만들 특성 열의 머리글 레이블을 지정합니다. 레이블은 MAX\_TOTAL\_LABEL (80) 문자보다 짧아야 합니다.

`pszValueLabel`

만들 값 열의 머리글 레이블을 지정합니다. 레이블은 MAX\_TOTAL\_LABEL (80) 문자보다 짧아야 합니다.

`nFooter`

바닥글의 행 수를 지정합니다. 바닥글 행은 변환되지 않으며, 문서에서 제거됩니다.

## 반환 값

실패하면 반환 값은 음수 값입니다.

버전 26.5.3 이하에서는 변환 자체가 실패하더라도 매개 변수가 올바르면 반환 값은 S\_OK입니다.

빠른 보기 모드에서는 반환 값이 E\_NOTIMPL입니다.

## 예시

다음 예시는 표의 열 2~4를 `Month` 열과 `Count` 열이 있는 줄로 변환합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Unpivot( hwndView, L"2-4", L"Month", L"Count", 0 );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

버전 21.4 이상에서 지원됩니다.
