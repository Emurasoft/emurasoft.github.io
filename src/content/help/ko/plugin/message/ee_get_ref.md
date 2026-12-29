# EE\_GET\_REF

지정한 플러그 인의 참조 수를 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetRef](../macro/editor_getref) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_REF
wParam = 0;
lParam = (LPARAM)(ATOM)atom;
```

## 매개 변수

`atom`

플러그 인 파일 이름(예: `WordCount.dll`)의 전역 아톰(`GlobalAddAtom`)을 지정합니다. 플러그 인이 PlugIns 폴더 바로 아래에 없으면 이 폴더를 기준으로 한 상대 경로를 사용하십시오.

## 반환 값

반환 값은 지정한 플러그 인의 참조 수입니다. 반환 값이 0 이하이면 지정한 플러그 인을 EmEditor에서 안전하게 언로드할 수 있습니다.
