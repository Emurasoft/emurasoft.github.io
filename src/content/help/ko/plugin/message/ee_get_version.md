# EE\_GET\_VERSION

버전 번호를 반환합니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetVersion](../macro/editor_getversion) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_VERSION
wParam = pnProductType;
lParam = 0;
```

## 매개 변수

`pnProductType`

정수 값에 대한 포인터를 지정합니다. 이 메시지는 다음 값 중 하나를 반환합니다.

|     |     |
| --- | --- |
| VERSION\_PRO | EmEditor Professional |
| VERSION\_FREE | EmEditor Free |

## 반환 값

버전 번호를 주 버전 × 10000 + 부 버전 × 1000 + 리비전으로 반환합니다. 예를 들어 버전 번호가 25.1.907이면 반환 값은 251907입니다.
