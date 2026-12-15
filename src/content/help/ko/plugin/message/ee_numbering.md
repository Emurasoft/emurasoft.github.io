# EE\_NUMBERING

커서 위치 또는 세로 선택 영역에 번호를 삽입합니다. 이 메시지를 명시적으로 보내거나 [Editor\_Numbering 인라인 함수](../macro/editor_numbering)를 사용할 수 있습니다.

```cpp
EE_NUMBERING
wParam = (WPARAM)(NUMBERING_INFO*)pNI;
lParam = 0;
```

## 매개 변수

`pUNI`

[NUMBERING\_INFO 구조체](../structure/numbering_info)에 대한 포인터를 지정합니다.

## 반환 값

성공하면 반환 값은 0입니다.

## 버전

버전 19.1 이상에서 지원됩니다.
