# Editor\_ShowOutline

윤곽을 표시하거나 숨깁니다. 이 인라인 함수를 사용하거나 [EE\_SHOW\_OUTLINE](../message/ee_show_outline) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_ShowOutline( HWND hwnd, WPARAM nFlags );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nFlags`

다음 값 중 하나를 지정합니다.

| 값 | 의미 |
| --- | --- |
| SHOW\_OUTLINE\_SHOW | 윤곽을 표시합니다. |
| SHOW\_OUTLINE\_HIDE | 윤곽을 숨깁니다. |

## 반환 값

반환 값은 사용되지 않습니다.

문서가 디스크 기반 모드(EI\_IS\_LARGE\_DOC가 TRUE를 반환하는 경우) 또는 빠른 보기 모드로 열려 있으면 아무 일도 일어나지 않습니다.

이 설정은 저장되지 않습니다. 다른 문서가 활성화되면 EmEditor는 다시 그 문서의 구성에 있는 설정을 사용합니다. 윤곽을 유지하려면 EVENT\_DOC\_SEL\_CHANGED에서 이 함수를 호출하십시오.

## 예시

다음 예시는 윤곽 가이드를 표시하고, 플러그 인을 다시 실행하면 숨깁니다.

```cpp
static bool s_bShow = false;

void CMyFrame::OnCommand( HWND hwndView )
{
	s_bShow = !s_bShow;
	Editor_ShowOutline( hwndView, s_bShow ? SHOW_OUTLINE_SHOW : SHOW_OUTLINE_HIDE );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 6.00 이상에서 지원됩니다.
