# Editor\_ShowTip

도구 설명을 표시하거나 숨깁니다. 이 인라인 함수를 사용하거나 [EE\_SHOW\_TIP](../message/ee_show_tip) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_ShowTip( HWND hwnd, TIP_INFO* pTipInfo );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pTipInfo`

[TIP\_INFO](../structure/tip_info) 구조체에 대한 포인터입니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 버전

EmEditor Professional 버전 16.9 이상에서 지원됩니다.
