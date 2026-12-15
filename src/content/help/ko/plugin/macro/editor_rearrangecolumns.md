# Editor\_RearrangeColumns

CSV 열을 재정렬합니다. 이 인라인 함수를 사용하거나 [EE\_REARRANGE\_COLUMNS](../message/ee_rearrange_columns) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
HRESULT Editor_RearrangeColumns( HWND hwnd, UINT nColumnArraySize, const int* piColumn );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nColumnArraySize`

`piColumn` 매개 변수에 지정한 열의 수를 지정합니다.

`piColumn`

재정렬할 열의 순서를 나타내는 정수 배열을 지정합니다. 예를 들어 "0, 2, 4"는 결과에 원래 CSV 문서의 첫 번째, 세 번째, 다섯 번째 열이 포함됨을 나타냅니다.

## 반환 값

HRESULT 값을 반환합니다. 0 또는 양수 값은 성공을, 음수 값은 실패를 의미합니다.

## 버전

버전 22.1 이상에서 지원됩니다.
