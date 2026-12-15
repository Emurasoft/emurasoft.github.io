# Editor\_DoIdle

도구 모음, 창 제목, 탭 등을 새로 고칩니다. 이 인라인 함수를 사용하거나 [EE\_DO\_IDLE](../message/ee_do_idle) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_DoIdle( HWND hwnd, BOOL bResetTab );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`bResetTab`

탭을 다시 설정합니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
