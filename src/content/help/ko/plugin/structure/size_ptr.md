# SIZE\_PTR

크기를 지정하는 데 사용됩니다. 32비트 플러그 인에서 SIZE\_PTR은 SIZE 구조체와 같습니다. 64비트 플러그 인에서는 각 필드가 32비트 정수에서 64비트 정수로 확장됩니다.

```cpp
typedef struct tagSIZE_PTR {
	LONG_PTR cx;
	LONG_PTR cy;
} SIZE_PTR, *PSIZE_PTR;
```

## 필드

`x`

x축 값을 지정합니다.

y

y축 값을 지정합니다.
