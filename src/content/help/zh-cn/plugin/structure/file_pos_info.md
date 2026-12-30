# FILE\_POS\_INFO

与 EI\_FILE\_POS\_TO\_LOGICAL 和 EI\_LOGICAL\_TO\_FILE\_POS 一起用于 [EE\_INFO 消息](../message/ee_info)。

```cpp
typedef struct _FILE_POS_INFO
{
	INT64 nFilePos;
	POINT_PTR ptLogical;
} FILE_POS_INFO;
```

## 字段

`nFilePos`

与 EI\_FILE\_POS\_TO\_LOGICAL 一起使用时，指定文件中的位置 (以文档编码的字节为单位)。与 EI\_LOGICAL\_TO\_FILE\_POS 一起使用时，接收文件中的位置。如果无法确定位置，则接收 -1。

`ptLogical`

与 EI\_FILE\_POS\_TO\_LOGICAL 一起使用时，接收逻辑位置。如果文件位置在文本之外，则接收 { -1, -1 }。与 EI\_LOGICAL\_TO\_FILE\_POS 一起使用时，指定逻辑位置。在快速查看模式下，文本之外的文件位置会调整为文本的开头或末尾；如果该位置尚未编入索引，则接收 { 0, 0 }。

## 版本

支持 Version 20.1 或之后的版本。
