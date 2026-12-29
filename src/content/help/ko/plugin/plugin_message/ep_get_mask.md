# EP\_GET\_MASK

도구 모음에 있는 플러그 인 버튼의 마스크 색을 가져옵니다.

```
EP_GET_MASK
hwnd = hwndParent;
wParam = flags;
lParam = 0;
```

## 매개 변수

`hwndParent`

EmEditor 프레임 창의 창 핸들 또는 플러그 인 설정 대화 상자와 같은 대화 상자의 창 핸들입니다.

`flags`

가져올 비트맵의 색 농도를 지정합니다. EmEditor는 현재 BITMAP\_24BIT\_COLOR만 보냅니다.

| 값 | 의미 |
| --- | --- |
| BITMAP\_24BIT\_COLOR | 24비트 색(트루 컬러) 비트맵 |
| BITMAP\_256\_COLOR | 256색 비트맵 |

## 반환 값

도구 모음에 있는 플러그 인 버튼의 마스크 색을 RGB( r, g, b ) 값으로 반환해야 합니다. 비트맵의 마스크 색은 도구 모음의 배경색으로 바뀝니다. 큰 비트맵의 마스크 색은 작은 비트맵의 마스크 색과 같아야 합니다. 현재 16색 비트맵에는 마스크 색을 지정할 수 없습니다. 반환 값이 0이면 EmEditor는 RGB(192,192,192)를 기본 마스크 색으로 사용합니다.

[프레임워크](../framework/index)를 사용하는 경우에는 이 메시지를 처리하지 마십시오. 대신 클래스에서 `_MASK_TRUE_COLOR`을(를) 설정하십시오. 자세한 내용은 [CETLFrame 멤버 변수](../member_variables/index)를 참조하십시오.

## 예시

프레임워크를 사용하지 않는 경우에는 [프레임워크 없이 플러그 인 만들기 (튜토리얼)](../tutorial/no_framework)에 있는 `PlugInProc`의 `switch` 문에 다음 줄을 추가하십시오.

```cpp
case EP_GET_MASK:
	return RGB( 255, 255, 255 );
```
