# UNPIVOT\_INFO

[EE\_UNPIVOT](../message/ee_unpivot) 메시지에서 사용됩니다.

```cpp
typedef struct _UNPIVOT_INFO {
	UINT cbSize;
	UINT nFlags;
	LPCWSTR pszSelect;
	LPCWSTR pszAttrLabel;
	LPCWSTR pszValueLabel;
	int nFooter;
} UNPIVOT_INFO;
```

## 필드

`cbSize`

sizeof( UNPIVOT\_INFO )를 지정합니다.

`nFlags`

사용되지 않습니다. 0이어야 합니다.

`pszSelect`

피벗을 해제할 열을 선택하는 문자열을 지정합니다. 예: "2-5", "3-", "1,3,5". 이 필드는 비워 둘 수 없습니다. 열 번호는 1부터 시작합니다. 열의 머리글도 지정할 수 있습니다.

`pszAttrLabel`

만들 특성 열의 머리글 레이블을 지정합니다. 레이블은 MAX\_TOTAL\_LABEL (80) 문자보다 짧아야 합니다.

`pszValueLabel`

만들 값 열의 머리글 레이블을 지정합니다. 레이블은 MAX\_TOTAL\_LABEL (80) 문자보다 짧아야 합니다.

`nFooter`

바닥글의 행 수를 지정합니다. 바닥글 행은 변환되지 않으며, 문서에서 제거됩니다.

## 버전

버전 21.4 이상에서 지원됩니다.
