# Editor\_SetStatusW

상태 표시줄에 유니코드 메시지를 표시합니다. 이 인라인 함수를 사용하거나 [EE\_SET\_STATUSW](../message/ee_set_statusw) 메시지를 명시적으로 보낼 수 있습니다.

상태 표시줄이 숨겨져 있으면 아무 일도 일어나지 않습니다.

```cpp
void Editor_SetStatusW( HWND hwnd, LPCWSTR szStatus, UINT nFlags = 0 );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`szStatus`

상태 표시줄에 표시할 메시지 텍스트를 지정합니다.

`nFlags`

STATUS\_FLAG\_NONE, STATUS\_FLAG\_MESSAGE, STATUS\_FLAG\_WARNING, STATUS\_FLAG\_ERROR 중 하나를 지정합니다. STATUS\_FLAG\_ERASE\_SHORTLY와 조합할 수 있습니다. 이 매개 변수는 C++에서만 사용할 수 있습니다.

| 값 | 의미 |
| --- | --- |
| STATUS\_FLAG\_NONE | 일반 색으로 메시지를 표시합니다. 버전 22.1.3 이상에서 지원됩니다. |
| STATUS\_FLAG\_MESSAGE | 기본 강조 색으로 메시지를 표시합니다. 버전 22.1.3 이상에서 지원됩니다. |
| STATUS\_FLAG\_WARNING | 노란색 배경으로 메시지를 표시합니다. 버전 22.1.3 이상에서 지원됩니다. |
| STATUS\_FLAG\_ERROR | 빨간색 배경으로 메시지를 표시합니다. 버전 22.1.3 이상에서 지원됩니다. |
| STATUS\_FLAG\_ERASE\_SHORTLY | 메시지를 약 1초 동안 표시한 후 지웁니다. 버전 22.1.3 이상에서 지원됩니다. |

## 반환 값

반환 값은 사용되지 않습니다.

## 예시

다음 예시는 상태 표시줄에 경고를 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_SetStatusW( hwndView, L"The document has long lines.", STATUS_FLAG_WARNING );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
