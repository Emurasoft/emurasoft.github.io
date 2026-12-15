# EE\_TOOLBAR\_CLOSE

사용자 지정 도구 모음을 닫습니다. 이 메시지를 명시적으로 보내거나 [Editor\_ToolbarClose](../macro/editor_toolbarclose) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_TOOLBAR_CLOSE
(UINT)wParam = nToolbarID
```

## 매개 변수

`nToolbarID`

닫을 도구 모음을 지정합니다. 이 값은 EE\_TOOLBAR\_OPEN 메시지의 반환 값입니다.

## 반환 값

메시지가 성공하고 도구 모음 상태가 변경되었으면 반환 값은 TRUE입니다. 메시지가 실패하거나 도구 모음 상태가 변경되지 않았으면 반환 값은 FALSE입니다.

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
