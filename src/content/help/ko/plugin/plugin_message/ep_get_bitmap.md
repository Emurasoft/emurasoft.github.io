# EP\_GET\_BITMAP

도구 모음에 표시되는 플러그 인의 다양한 크기와 색 농도에 대한 비트맵 리소스 ID를 가져옵니다.

```
EP_GET_BITMAP
hwnd = hwndParent;
wParam = flags;
lParam = 0;
```

## 매개 변수

`hwndParent`

EmEditor 프레임 창의 창 핸들 또는 플러그 인 설정 대화 상자와 같은 대화 상자의 창 핸들입니다.

`flags`

가져올 비트맵의 크기와 색 농도를 지정합니다. 다음 플래그의 조합입니다. EmEditor는 현재 BITMAP\_256\_COLOR를 보내지 않습니다.

| 값 | 의미 |
| --- | --- |
| BITMAP\_SMALL | 작은 비트맵(16x16 픽셀) |
| BITMAP\_LARGE | 큰 비트맵(24x24 픽셀) |
| BITMAP\_16\_COLOR | 16색 비트맵 |
| BITMAP\_24BIT\_COLOR | 24비트 색(트루 컬러) 비트맵 |
| BITMAP\_256\_COLOR | 256색 비트맵 |
| BITMAP\_DEFAULT | 기본 상태 비트맵 |
| BITMAP\_DISABLED | 사용 안 함 상태 비트맵 |
| BITMAP\_HOT | 핫 상태 비트맵 |

## 반환 값

요청된 크기와 색 농도에 대한 비트맵 리소스 ID를 반환해야 합니다. 반환 값이 0이면 EmEditor는 GetBitmapID 내보내기 함수를 사용하여 작은 16색 비트맵을 가져옵니다.

[프레임워크](../framework/index)를 사용하는 경우에는 이 메시지를 처리하지 마십시오. 대신 클래스에서 `_IDB_BITMAP`, `_IDB_16C_24`, `_IDB_TRUE_...`을(를) 설정하십시오. 자세한 내용은 [CETLFrame 멤버 변수](../member_variables/index)를 참조하십시오.

## 예시

프레임워크를 사용하지 않는 경우에는 [프레임워크 없이 플러그 인 만들기 (튜토리얼)](../tutorial/no_framework)에 있는 `PlugInProc`의 `switch` 문에 다음 줄을 추가하십시오. `IDB_ICON_16`과 `IDB_ICON_24`는 리소스 파일에 있는 16 x 16픽셀과 24 x 24픽셀의 비트맵입니다.

```cpp
case EP_GET_BITMAP:
	return ( wParam & BITMAP_LARGE ) ? IDB_ICON_24 : IDB_ICON_16;
```
