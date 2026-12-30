# FILE\_POS\_INFO

EI\_FILE\_POS\_TO\_LOGICAL または EI\_LOGICAL\_TO\_FILE\_POS を指定した [EE\_INFO メッセージ](../message/ee_info)で使用します。

```cpp
typedef struct _FILE_POS_INFO
{
	INT64 nFilePos;
	POINT_PTR ptLogical;
} FILE_POS_INFO;
```

## フィールド

`nFilePos`

EI\_FILE\_POS\_TO\_LOGICAL で使用する場合、ファイル内の位置を、文書のエンコードでのバイト数で指定します。EI\_LOGICAL\_TO\_FILE\_POS で使用する場合、ファイル内の位置を受け取ります。位置を決定できない場合は -1 を受け取ります。

`ptLogical`

EI\_FILE\_POS\_TO\_LOGICAL で使用する場合、論理位置を受け取ります。ファイル内の位置がテキストの範囲外の場合は { -1, -1 } を受け取ります。EI\_LOGICAL\_TO\_FILE\_POS で使用する場合、論理位置を指定します。高速ビュー モードでは、テキストの範囲外のファイル内の位置は、テキストの先頭または末尾に調整されます。位置のインデックスがまだ作成されていない場合は { 0, 0 } を受け取ります。

## バージョン

Version 20.1 以上で利用できます。
