# SUM\_INFO

與 EI\_GET\_SUM 一起用於 [EE\_INFO 訊息](../message/ee_info)。

```cpp
typedef struct _SUM_INFO
{
	UINT cbSize;
	INT64 nCount;
	INT64 nSum;
	double dSum;
} SUM_INFO;
```

## 欄位

`cbSize`

一定是 sizeof( SUM\_INFO )。

`nCount`

接收選取範圍中包含的數字個數。

`nSum`

如果所有數字都是整數，接收數字的總和。如果數字包含小數，此欄位接收 INT64\_MIN。

`dSum`

以浮點數值接收數字的總和。

## 版本

支援 Version 21.5 或之後的版本。
