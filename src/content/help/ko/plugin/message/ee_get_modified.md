# EE\_GET\_MODIFIED

텍스트의 수정 상태를 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetModified](../macro/editor_getmodified) 인라인 함수 또는 [Editor\_DocGetModified](../macro/editor_docgetmodified) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_MODIFIED
wParam = (WPARAM) MAKEWPARAM(0, iDoc+1);
lParam = hDoc;
```

## 매개 변수

`iDoc`

대상 문서가 있는 탭의 인덱스를 지정합니다. 탭의 분할 창에 두 문서가 있으면 활성 문서가 대상이 됩니다. wParam의 상위 워드에 1부터 시작하는 인덱스를 지정해야 합니다. wParam의 상위 워드에 0을 지정하면 현재 활성 문서가 대상이 됩니다.

`hDoc`

필요에 따라 대상 문서의 핸들을 지정합니다. 이 매개 변수를 지정하는 경우 iDoc은 0이어야 합니다.

## 반환 값

텍스트가 수정되었으면 반환 값은 TRUE입니다. 텍스트가 수정되지 않았으면 반환 값은 FALSE입니다.
