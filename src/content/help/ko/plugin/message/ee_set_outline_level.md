# EE\_SET\_OUTLINE\_LEVEL

지정한 논리 줄의 윤곽 수준을 설정합니다. 이 메시지를 명시적으로 보내거나 [Editor\_SetOutlineLevel](../macro/editor_setoutlinelevel) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_SET_OUTLINE_LEVEL
wParam = (WPARAM) (INT_PTR) nLogicalLine;
lParam = (LPARAM) (int) nLevel;
```

## 매개 변수

`nLogicalLine`

0부터 시작하는 논리 줄을 지정합니다.

`nLevel`

윤곽 수준을 지정합니다. 첫 번째 수준은 0이고 최대 수준은 31입니다.

## 반환 값

반환 값은 지정한 논리 줄의 이전 윤곽 수준입니다. 오류가 발생하면 반환 값은 -1입니다. 문서가 디스크 기반 모드(EI\_IS\_LARGE\_DOC가 TRUE를 반환하는 경우) 또는 빠른 보기 모드로 열려 있는 경우에도 오류가 발생합니다.

EmEditor의 윤곽 모음 또는 윤곽 가이드가 열려 있으면 EmEditor가 직접 수준을 계산하여, 설정한 수준을 바꿉니다.

## 버전

EmEditor Professional 버전 6.00 이상에서 지원됩니다.
