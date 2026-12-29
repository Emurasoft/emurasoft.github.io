# EE\_CUSTOM\_BAR\_CLOSE

사용자 지정 모음을 닫습니다. 이 메시지를 명시적으로 보내거나 [Editor\_CustomBarClose](../macro/editor_custombarclose) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_CUSTOM_BAR_CLOSE
wParam = nCustomBarID;
lParam = 0;
```

## 매개 변수

`nCustomBarID`

닫을 사용자 지정 모음을 지정합니다. 이 값은 EE\_CUSTOM\_BAR\_OPEN 메시지의 반환 값입니다.

## 반환 값

메시지가 성공하면 반환 값은 TRUE입니다. 메시지가 실패하면 반환 값은 FALSE입니다.

## 버전

EmEditor Professional 버전 6.00 이상에서 지원됩니다.
