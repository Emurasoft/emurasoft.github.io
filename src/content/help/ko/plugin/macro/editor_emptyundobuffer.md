# Editor\_EmptyUndoBuffer

실행 취소 및 다시 실행 명령의 버퍼를 비웁니다. 이 인라인 함수를 사용하거나 [EE\_EMPTY\_UNDO\_BUFFER](../message/ee_empty_undo_buffer) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_EmptyUndoBuffer( HWND hwnd );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 예시

다음 예시는 새 문서에 내용을 채우고, 실행 취소로 그 텍스트가 없어지지 않게 합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_InsertW( hwndView, L"Minutes of the meeting\r\n\r\nDate:\r\nPeople:\r\n" );
	Editor_EmptyUndoBuffer( hwndView );
	Editor_SetModified( hwndView, FALSE );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
