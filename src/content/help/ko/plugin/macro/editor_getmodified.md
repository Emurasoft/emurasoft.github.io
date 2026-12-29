# Editor\_GetModified

텍스트의 수정 상태를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_MODIFIED](../message/ee_get_modified) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_GetModified( HWND hwnd );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

## 반환 값

텍스트가 수정되었으면 반환 값은 TRUE입니다. 텍스트가 수정되지 않았으면 반환 값은 FALSE입니다.

## 예시

다음 예시는 문서가 수정되었고 파일 이름이 있으면 문서를 저장합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( !Editor_GetModified( hwndView ) )  return;
	if( Editor_Info( hwndView, EI_GET_UNTITLED, 0 ) )  return;
	Editor_Info( hwndView, EI_SAVE_DOC, 0 );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
