# Editor\_ActivateTemp

기존 임시 텍스트를 활성화합니다. 이 인라인 함수를 사용하거나 [EE\_EDIT\_TEMP](../message/ee_edit_temp) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT Editor_ActivateTemp( HWND hwnd, UINT nEditID, const POINT_PTR* pptInitialCaret = NULL );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nEditID`

활성화할 임시 텍스트의 ID를 지정합니다. ID는 0이 아니어야 합니다. 0이면 EmEditor는 대신 창의 첫 번째 일반 문서를 사용합니다.

`pptInitialCaret`

초기 커서 위치를 지정합니다.

## 반환 값

임시 텍스트를 찾으면 반환 값은 그 임시 텍스트의 ID(`nEditID`)입니다. 찾지 못하면 반환 값은 0입니다.

## 예시

다음 예시는 처음에는 텍스트를 새 탭에서 열고, 다음부터는 같은 탭을 활성화합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( m_nTempID != 0 && Editor_ActivateTemp( hwndView, m_nTempID ) != 0 )  return;
	m_nTempID = Editor_EditTemp( hwndView, L"Hello", L"My Note", L"", L"Text", CODEPAGE_UTF8 );
}
```

클래스에 다음 줄을 추가합니다.

```cpp
UINT m_nTempID = 0;
```

ID는 창마다 다르므로 정적 변수가 아니라 클래스의 멤버로 둡니다.

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor 버전 9.00 이상에서 지원됩니다.
