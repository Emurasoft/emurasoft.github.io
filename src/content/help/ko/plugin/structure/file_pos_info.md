# FILE\_POS\_INFO

EI\_FILE\_POS\_TO\_LOGICAL 및 EI\_LOGICAL\_TO\_FILE\_POS와 함께 [EE\_INFO 메시지](../message/ee_info)에서 사용됩니다.

```cpp
typedef struct _FILE_POS_INFO
{
	INT64 nFilePos;
	POINT_PTR ptLogical;
} FILE_POS_INFO;
```

## 필드

`nFilePos`

EI\_FILE\_POS\_TO\_LOGICAL과 함께 사용하면 파일 내 위치를 문서 인코딩의 바이트 단위로 지정합니다. EI\_LOGICAL\_TO\_FILE\_POS와 함께 사용하면 파일 내 위치를 받습니다. 위치를 확인할 수 없으면 -1을 받습니다.

`ptLogical`

EI\_FILE\_POS\_TO\_LOGICAL과 함께 사용하면 논리 위치를 받습니다. 파일 위치가 텍스트 범위를 벗어나면 { -1, -1 }을 받습니다. EI\_LOGICAL\_TO\_FILE\_POS와 함께 사용하면 논리 위치를 지정합니다. 빠른 보기 모드에서는 텍스트 범위를 벗어난 파일 위치가 텍스트의 시작이나 끝으로 조정되며, 위치의 인덱스가 아직 만들어지지 않았으면 { 0, 0 }을 받습니다.

## 버전

버전 20.1 이상에서 지원됩니다.
