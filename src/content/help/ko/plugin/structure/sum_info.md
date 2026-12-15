# SUM\_INFO

EI\_GET\_SUM과 함께 [EE\_INFO 메시지](../message/ee_info)에서 사용됩니다.

```cpp
typedef struct _SUM_INFO
{
	UINT cbSize;
	INT64 nCount;
	INT64 nSum;
	double dSum;
} SUM_INFO;
```

## 필드

`cbSize`

sizeof( SUM\_INFO )여야 합니다.

`nCount`

선택 영역에 포함된 숫자의 개수를 받습니다.

`nSum`

모든 숫자가 정수이면 숫자의 합계를 받습니다. 숫자에 소수가 포함되어 있으면 이 필드는 INT64\_MIN을 받습니다.

`dSum`

숫자의 합계를 부동 소수점 값으로 받습니다.

## 버전

버전 21.5 이상에서 지원됩니다.
