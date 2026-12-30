# FILE\_POS\_INFO

與 EI\_FILE\_POS\_TO\_LOGICAL 和 EI\_LOGICAL\_TO\_FILE\_POS 一起用於 [EE\_INFO 訊息](../message/ee_info)。

```cpp
typedef struct _FILE_POS_INFO
{
	INT64 nFilePos;
	POINT_PTR ptLogical;
} FILE_POS_INFO;
```

## 欄位

`nFilePos`

與 EI\_FILE\_POS\_TO\_LOGICAL 一起使用時，以文件編碼的位元組數指定檔案中的位置。與 EI\_LOGICAL\_TO\_FILE\_POS 一起使用時，接收檔案中的位置。如果無法確定位置，則接收 -1。

`ptLogical`

與 EI\_FILE\_POS\_TO\_LOGICAL 一起使用時，接收邏輯位置。如果檔案位置在文字範圍之外，則接收 { -1, -1 }。與 EI\_LOGICAL\_TO\_FILE\_POS 一起使用時，指定邏輯位置。在快速檢視模式中，文字範圍之外的檔案位置會調整為文字的開頭或結尾；如果該位置尚未編入索引，則接收 { 0, 0 }。

## 版本

支援 Version 20.1 或之後的版本。
