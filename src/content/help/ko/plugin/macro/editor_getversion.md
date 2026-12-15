# Editor\_GetVersion

버전 번호를 반환합니다. 이 인라인 함수를 사용하거나 [EE\_GET\_VERSION](../message/ee_get_version) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT Editor_GetVersion( HWND hwnd );
UINT Editor_GetVersionEx( HWND hwnd, UINT* pnProductType );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pnProductType`

부호 없는 정수 값에 대한 포인터를 지정합니다. 이 메시지는 다음 값 중 하나를 반환합니다.

|     |     |
| --- | --- |
| VERSION\_PRO | EmEditor Professional |
| VERSION\_FREE | EmEditor Free |

## 반환 값

주 버전 번호에 10000을 곱한 값, 부 버전 번호에 1000을 곱한 값, 버전 번호의 세 번째 부분을 더한 값을 반환합니다. 예를 들어 버전 번호가 25.1.907이면 반환 값은 251907입니다.
