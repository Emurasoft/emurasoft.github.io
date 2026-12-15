# EP\_SET\_UNINSTALL

플러그 인을 제거합니다.

```
EP_SET_UNINSTALL
hwnd = hwndParent;
wParam = (WPARAM) (LPWSTR) pszUninstallCommand;
lParam = (LPARAM) (LPWSTR) pszUninstallParam;
```

## 매개 변수

`hwndParent`

플러그 인 설정 대화 상자의 창 핸들입니다.

`pszUninstallCommand`

반환 값이 UNINSTALL\_RUN\_COMMAND일 때 실행할 명령을 받는 MAX\_PATH 문자 크기의 버퍼에 대한 포인터입니다.

`pszUninstallParam`

반환 값이 UNINSTALL\_RUN\_COMMAND일 때 실행할 명령의 매개 변수를 받는 MAX\_PATH 문자 크기의 버퍼에 대한 포인터입니다.

## 반환 값

반환 값은 다음 값 중 하나입니다.

| 값 | 의미 |
| --- | --- |
| UNINSTALL\_FALSE | 제거하지 않습니다. |
| UNINSTALL\_SIMPLE\_DELETE | 플러그 인 DLL 파일을 단순히 삭제합니다. |
| UNINSTALL\_RUN\_COMMAND | 지정한 명령을 실행합니다. |

TRUE (1)는 UNINSTALL\_SIMPLE\_DELETE와 같은 의미이고, FALSE (0)는 UNINSTALL\_FALSE와 같은 의미입니다.

## 참고

반환 값이 UNINSTALL\_FALSE가 아니면 EmEditor는 [EVENT\_CLOSE](../event/index) 이벤트를 보내고 플러그 인을 언로드한 다음 DLL 파일을 삭제하거나 명령을 실행합니다.

## 버전

버전 3.00 이상에서 지원됩니다. 단, 반환 값 UNINSTALL\_RUN\_COMMAND와 pszUninstallCommand 매개 변수 및 pszUninstallParam 매개 변수는 버전 6.00 이상에서 지원됩니다.
