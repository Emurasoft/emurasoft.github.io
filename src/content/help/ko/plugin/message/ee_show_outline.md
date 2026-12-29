# EE\_SHOW\_OUTLINE

윤곽을 표시하거나 숨깁니다. 이 메시지를 명시적으로 보내거나 [Editor\_ShowOutline](../macro/editor_showoutline) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_SHOW_OUTLINE
wParam = (WPARAM) (INT_PTR) nFlags;
lParam = 0;
```

## 매개 변수

`nFlags`

다음 값 중 하나를 지정합니다.

| 값 | 의미 |
| --- | --- |
| SHOW\_OUTLINE\_SHOW | 윤곽을 표시합니다. |
| SHOW\_OUTLINE\_HIDE | 윤곽을 숨깁니다. |

## 반환 값

반환 값은 사용되지 않습니다.

문서가 디스크 기반 모드(EI\_IS\_LARGE\_DOC가 TRUE를 반환하는 경우) 또는 빠른 보기 모드로 열려 있으면 아무 일도 일어나지 않습니다.

이 설정은 저장되지 않습니다. 다른 문서가 활성화되면 EmEditor는 다시 그 문서의 구성에 있는 설정을 사용합니다. 윤곽을 유지하려면 EVENT\_DOC\_SEL\_CHANGED에서 이 메시지를 보내십시오.

## 버전

EmEditor Professional 버전 6.00 이상에서 지원됩니다.
