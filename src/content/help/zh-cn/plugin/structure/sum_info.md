# SUM\_INFO

与 EI\_GET\_SUM 一起用于 [EE\_INFO 消息](../message/ee_info)。

```cpp
typedef struct _SUM_INFO
{
	UINT cbSize;
	INT64 nCount;
	INT64 nSum;
	double dSum;
} SUM_INFO;
```

## 字段

`cbSize`

必须是 sizeof( SUM\_INFO )。

`nCount`

接收选区中包含的数字的个数。

`nSum`

如果所有数字都是整数，接收数字的总和。如果数字中包含小数，此字段接收 INT64\_MIN。

`dSum`

以浮点值接收数字的总和。

## 版本

支持 Version 21.5 或之后的版本。
