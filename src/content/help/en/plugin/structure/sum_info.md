# SUM\_INFO

Used by [EE\_INFO message](../message/ee_info) with EI\_GET\_SUM.

```cpp
typedef struct _SUM_INFO
{
	UINT cbSize;
	INT64 nCount;
	INT64 nSum;
	double dSum;
} SUM_INFO;
```

## Fields

`cbSize`

Must be sizeof( SUM\_INFO ).

`nCount`

Receives the count of numbers contained in the selection.

`nSum`

Receives the sum of the numbers if all the numbers are integers. If the numbers include a decimal number, this field receives INT64\_MIN.

`dSum`

Receives the sum of the numbers as a floating-point value.

## Version

Supported on Version 21.5 or later.
