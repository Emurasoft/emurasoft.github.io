# EE\_FREE

지정한 플러그 인을 해제합니다. 이 메시지를 명시적으로 보내거나 [Editor\_Free](../macro/editor_free) 인라인 함수를 사용할 수 있습니다.

EmEditor는 플러그 인의 참조 수를 확인하지 않습니다. 다른 플러그 인이 사용할 가능성이 있으면 먼저 [EE\_GET\_REF](ee_get_ref)로 참조 수를 확인하십시오. 플러그 인은 자기 자신을 해제하면 안 됩니다.

```cpp
EE_FREE
wParam = 0;
lParam = (LPARAM)(ATOM)atom;
```

## 매개 변수

`atom`

플러그 인 파일 이름(예: `WordCount.dll`)의 전역 아톰(`GlobalAddAtom`)을 지정합니다. 플러그 인이 PlugIns 폴더 바로 아래에 없으면 이 폴더를 기준으로 한 상대 경로를 사용하십시오.

## 반환 값

플러그 인이 해제되면 반환 값은 TRUE입니다. 플러그 인이 해제되지 않으면 반환 값은 FALSE입니다.
