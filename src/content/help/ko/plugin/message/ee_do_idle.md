# EE\_DO\_IDLE

도구 모음, 창 제목, 탭 등을 새로 고칩니다. 이 메시지를 명시적으로 보내거나 [Editor\_DoIdle](../macro/editor_doidle) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_DO_IDLE
wParam = (WPARAM) (BOOL) bResetTab;
lParam = (LPARAM) 0;
```

## 매개 변수

`bResetTab`

탭을 다시 설정합니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 버전

EmEditor Professional 버전 6.00 이상에서 지원됩니다.
