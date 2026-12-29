# Editor\_CloseTemp

임시 텍스트를 닫습니다. 이 인라인 함수를 사용하거나 [EE\_EDIT\_TEMP](../message/ee_edit_temp) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT Editor_CloseTemp( HWND hwnd, UINT nEditID );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nEditID`

닫을 임시 텍스트의 ID를 지정합니다. ID는 0이 아니어야 합니다. 0이면 EmEditor는 대신 창의 첫 번째 일반 문서를 사용합니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 예시

다음 예시는 텍스트를 새 탭에서 열고, 플러그 인을 다시 실행하면 그 탭을 닫습니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( m_nTempID == 0 ){
		m_nTempID = Editor_EditTemp( hwndView, L"Hello", L"My Note", L"", L"Text", CODEPAGE_UTF8 );
	}
	else {
		Editor_CloseTemp( hwndView, m_nTempID );
		m_nTempID = 0;
	}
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
