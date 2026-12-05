# Editor\_DoIdle

도구 모음, 창 제목, 탭, 및 다른 항목을 새로 고침합니다. 이 인라인 함수를 사용하거나 [EE\_DO\_IDLE](../message/ee_do_idle) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
Editor_DoIdle( HWND hwnd, BOOL bResetTab );
```

## 매개 변수

`hwnd`

보기의 창 핸들 또는 EmEditor의 프레임을 지정합니다.

`bResetTab`

탭을 새로 고침 합니다.

## 반환 값

반환 값이 사용되지 않습니다.

## 버전

엠에디터 프로페셔널 버전 5.00 이상에서만 지원됩니다.
