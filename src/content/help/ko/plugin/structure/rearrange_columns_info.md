# REARRANGE\_COLUMNS\_INFO

[EE\_REARRANGE\_COLUMNS](../message/ee_rearrange_columns) 메시지에서 사용됩니다.

```cpp
typedef struct _REARRANGE_COLUMNS_INFO {
	UINT cbSize;
	UINT nColumnArraySize;
	const int* piColumn;
} REARRANGE_COLUMNS_INFO;
```

## 필드

`cbSize`

sizeof( REARRANGE\_COLUMNS\_INFO )를 지정합니다.

`nColumnArraySize`

`piColumn` 필드에 지정한 열의 수를 지정합니다.

`piColumn`

재정렬할 열의 순서를 나타내는 정수 배열을 지정합니다. 예를 들어 "0, 2, 4"는 결과에 원래 CSV 문서의 첫 번째, 세 번째, 다섯 번째 열이 포함됨을 나타냅니다.

## 버전

버전 22.1 이상에서 지원됩니다.
