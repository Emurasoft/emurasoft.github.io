# POINT\_PTR

포인트 위치를 지정하는데 사용됩니다. 32 비트 플러그 인에서 POINT\_PTR은 POINT 구조와 동일합니다.
64 비트 플러그 인에서 각 필드는 32비트 정수부터 64비트 정수로 확장됩니다.

```cpp
typedef struct tagPOINT_PTR {
	LONG_PTR x;
	LONG_PTR y;
} POINT_PTR, *PPOINT_PTR;
```

## 필드

_x_

x 축 값을 지정합니다.

y

y 축 값을 지정합니다.
