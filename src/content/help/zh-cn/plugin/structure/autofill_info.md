# AUTOFILL\_INFO

用于 [EE\_AUTOFILL](../message/ee_autofill) 消息。

```cpp
typedef struct _AUTOFILL_INFO {
	UINT cbSize;
	POINT_PTR ptSrcCellStart;
	POINT_PTR ptSrcCellEnd;
	POINT_PTR ptDestCellStart;
	POINT_PTR ptDestCellEnd;
	DWORD dwFlags;
	INT64 nIncrement;
} AUTOFILL_INFO;
```

## 成员

`cbSize`

以字节为单位的数据结构大小。在发送 [EE\_AUTOFILL](../message/ee_autofill) 消息之前，把这个成员设为 sizeof ( AUTOFILL\_INFO )。

`ptSrcCellStart`

指定源范围的第一个单元格。`x` 成员是列的索引（从零开始），`y` 成员是逻辑行号（从零开始）。其他三个位置也以同样的方式指定。

`ptSrcCellEnd`

指定源范围的最后一个单元格。

`ptDestCellStart`

指定目标范围的第一个单元格。要垂直填充，目标范围的列必须与源范围相同；要水平填充，目标范围的行必须与源范围相同。否则，消息会失败并返回 E\_INVALIDARG。

`ptDestCellEnd`

指定目标范围的最后一个单元格。

`dwFlags`

指定一个下列值的组合。

| 值 | 含义 |
| --- | --- |
| FLAG\_FILL\_DEFAULT | EmEditor 决定填充到目标单元格的值。 |
| FLAG\_FILL\_COPY | 将源范围中的值复制到目标范围，必要时重复。 |
| FLAG\_FILL\_SERIES | 将源范围中的值作为一个序列扩展到目标范围。 |
| FLAG\_FILL\_FLASH | 执行快速填充操作，即根据检测到的模式将源范围内的值扩展到目标范围。该标志仅适用于垂直方向。 |
| FLAG\_FILL\_DONT\_OVERWRITE | 自动填充操作不会改写目标范围中的现有单元格。不能与 FLAG\_FILL\_FLASH 结合使用。 |
| FLAG\_FILL\_REPEAT | 自动填充操作将在非空单元格上重复显示新的值。不能与 FLAG\_FILL\_FLASH 结合使用。 |
| FLAG\_FILL\_EXPAND\_SELECTION | 自动填充操作后选择目标单元格。 |

`nIncrement`

如果源范围只指定了一个单元格，并且为 `dwFlags` 成员指定了 **FLAG\_FILL\_SERIES**，则指定序列的增量。

## 版本

支持 EmEditor 17.5 或之后的版本。
