# AUTOFILL\_INFO

[EE\_AUTOFILL](../message/ee_autofill) 메시지에서 사용됩니다.

```cpp
typedef struct _AUTOFILL_INFO {
	UINT cbSize;
	POINT_PTR ptSrcCellStart;
	POINT_PTR ptSrcCellEnd;
	POINT_PTR ptDestCellStart;
	POINT_PTR ptDestCellEnd;
	DWORD dwFlags;
	INT64 nIncrement;
} AUTOFILL_INFO;
```

## 멤버

`cbSize`

이 데이터 구조체의 크기(바이트 단위)입니다. [EE\_AUTOFILL](../message/ee_autofill) 메시지를 보내기 전에 이 멤버를 sizeof( AUTOFILL\_INFO )로 설정하십시오.

`ptSrcCellStart`

원본 범위의 첫 번째 셀을 지정합니다. `x` 멤버는 열의 0부터 시작하는 인덱스이고, `y` 멤버는 0부터 시작하는 논리 줄 번호입니다. 다른 세 위치도 같은 방법으로 지정합니다.

`ptSrcCellEnd`

원본 범위의 마지막 셀을 지정합니다.

`ptDestCellStart`

대상 범위의 첫 번째 셀을 지정합니다. 대상 범위는 세로로 채우려면 원본 범위와 열이 같아야 하고, 가로로 채우려면 원본 범위와 줄이 같아야 합니다. 그렇지 않으면 메시지는 E\_INVALIDARG로 실패합니다.

`ptDestCellEnd`

대상 범위의 마지막 셀을 지정합니다.

`dwFlags`

다음 값의 조합을 지정합니다.

| 값 | 의미 |
| --- | --- |
| FLAG\_FILL\_DEFAULT | 대상 셀을 채울 값을 EmEditor가 결정합니다. |
| FLAG\_FILL\_COPY | 원본 범위의 값을 대상 범위에 복사하며, 필요하면 반복합니다. |
| FLAG\_FILL\_SERIES | 원본 범위의 값을 연속 데이터로 대상 범위까지 확장합니다. |
| FLAG\_FILL\_FLASH | 빠른 채우기 작업을 수행합니다. 즉, 감지된 패턴에 따라 원본 범위의 값을 대상 범위까지 확장합니다. 이 플래그는 세로 방향에서만 유효합니다. |
| FLAG\_FILL\_DONT\_OVERWRITE | 자동 채우기 작업이 대상 범위의 기존 셀을 덮어쓰지 않습니다. FLAG\_FILL\_FLASH와 함께 사용할 수 없습니다. |
| FLAG\_FILL\_REPEAT | 비어 있지 않은 셀에서 새 값으로 자동 채우기 작업을 반복합니다. FLAG\_FILL\_FLASH와 함께 사용할 수 없습니다. |
| FLAG\_FILL\_EXPAND\_SELECTION | 자동 채우기 작업 후 대상 셀을 선택합니다. |

`nIncrement`

원본 범위에 셀 하나만 지정하고 `dwFlags` 멤버에 **FLAG\_FILL\_SERIES**를 지정한 경우 연속 데이터의 증분을 지정합니다.

## 버전

버전 17.5 이상에서 지원됩니다.
