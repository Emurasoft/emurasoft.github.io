# SUM\_INFO

EI\_GET\_SUM を指定した [EE\_INFO メッセージ](../message/ee_info)で使用します。

```cpp
typedef struct _SUM_INFO
{
	UINT cbSize;
	INT64 nCount;
	INT64 nSum;
	double dSum;
} SUM_INFO;
```

## フィールド

`cbSize`

sizeof( SUM\_INFO ) を指定する必要があります。

`nCount`

選択範囲に含まれる数値の個数を受け取ります。

`nSum`

すべての数値が整数の場合、数値の合計を受け取ります。数値に小数が含まれる場合、このフィールドは INT64\_MIN を受け取ります。

`dSum`

数値の合計を浮動小数点数の値として受け取ります。

## バージョン

Version 21.5 以上で利用できます。
