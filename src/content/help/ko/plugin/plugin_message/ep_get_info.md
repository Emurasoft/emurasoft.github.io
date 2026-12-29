# EP\_GET\_INFO

플러그 인에 대한 정보를 가져옵니다.

```
EP_GET_INFO
hwnd = hwndParent;
wParam = flag;
lParam = 0;
```

## 매개 변수

`hwndParent`

EmEditor 프레임 창 또는 EmEditor 보기의 창 핸들입니다.

`flag`

요청하는 정보의 유형을 지정합니다. 다음 값 중 하나입니다.

| 값 | 의미 |
| --- | --- |
| EPGI\_ALLOW\_OPEN\_SAME\_GROUP | 플러그 인이 EmEditor가 같은 그룹에서 새 파일을 여는 것을 허용하면 TRUE를 반환합니다. |
| EPGI\_ALLOW\_MULTIPLE\_INSTANCES | 플러그 인이 여러 인스턴스를 지원하면 TRUE를 반환합니다. 플러그 인을 둘 이상의 프레임에서 동시에 실행할 수 있도록 하려면 이 메시지는 TRUE를 반환해야 합니다. 여러 인스턴스가 실행 중일 때는 전역 변수가 공유된다는 점에 유의하십시오. |
| EPGI\_MAX\_EE\_VERSION | 지원되는 EmEditor의 가장 새로운 버전 번호 \* 1000을 반환합니다. EmEditor는 보내지 않습니다. |
| EPGI\_MIN\_EE\_VERSION | 지원되는 EmEditor의 가장 오래된 버전 번호 \* 1000을 반환합니다. EmEditor는 보내지 않습니다. |
| EPGI\_SUPPORT\_EE\_PRO | EmEditor Professional이 지원되면 TRUE를 반환합니다. EmEditor는 보내지 않습니다. |
| EPGI\_SUPPORT\_EE\_STD | EmEditor Standard가 지원되면 TRUE를 반환합니다. EmEditor는 보내지 않습니다. |
| EPGI\_USE\_CUSTOM\_BAR | 플러그 인이 사용자 지정 모음을 표시하면 TRUE를 반환합니다. 이 경우 플러그 인은 [사용자 지정 모음 옵션](../../cmd/window/pane_menu) 메뉴에 다른 모음과 함께 표시됩니다. (버전 25.1 이상에서 지원됩니다.) |

## 반환 값

반환 값은 flag 매개 변수에 따라 다릅니다.

[프레임워크](../framework/index)를 사용하는 경우에는 이 메시지를 처리하지 마십시오. 대신 클래스에서 `_ALLOW_OPEN_SAME_GROUP`, `_ALLOW_MULTIPLE_INSTANCES`, `_USE_CUSTOM_BAR`을(를) 설정하십시오. 자세한 내용은 [CETLFrame 멤버 변수](../member_variables/index)를 참조하십시오.

## 예시

프레임워크를 사용하지 않는 경우에는 [프레임워크 없이 플러그 인 만들기 (튜토리얼)](../tutorial/no_framework)에 있는 `PlugInProc`의 `switch` 문에 다음 줄을 추가하십시오.

```cpp
case EP_GET_INFO:
	return wParam == EPGI_ALLOW_OPEN_SAME_GROUP || wParam == EPGI_ALLOW_MULTIPLE_INSTANCES;
```

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
