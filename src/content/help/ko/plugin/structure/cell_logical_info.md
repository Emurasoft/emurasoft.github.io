# CELL\_LOGICAL\_INFO

EI\_CELL\_TO\_LOGICAL 및 EI\_LOGICAL\_TO\_CELL과 함께 [EE\_INFO 메시지](../message/ee_info)에서 사용됩니다.

```cpp
typedef struct _CELL_LOGICAL_INFO
{
	POINT_PTR ptLogical;
	int iCsvColumn;
} CELL_LOGICAL_INFO;
```

## 필드

`ptLogical`

EI\_CELL\_TO\_LOGICAL과 함께 사용하면 `y` 멤버로 논리 줄을 지정하고, 이 필드는 셀 시작의 논리 위치를 받습니다. EI\_LOGICAL\_TO\_CELL과 함께 사용하면 논리 위치를 지정합니다.

`iCsvColumn`

EI\_CELL\_TO\_LOGICAL과 함께 사용하면 열의 0부터 시작하는 인덱스를 지정합니다. EI\_LOGICAL\_TO\_CELL과 함께 사용하면 논리 위치에 있는 열의 0부터 시작하는 인덱스를 받습니다.

## 버전

버전 20.1 이상에서 지원됩니다.
