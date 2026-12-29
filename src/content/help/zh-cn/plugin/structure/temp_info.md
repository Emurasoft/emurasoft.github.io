# TEMP\_INFO

用于 [EE\_EDIT\_TEMP](../message/ee_edit_temp) 消息以及 [EVENT\_TEMP\_SAVING 事件](../event/index) 中。

```cpp
typedef struct _TEMP_INFO {
	size_t cbSize;
	LPCWSTR pszTempText;
	LPCWSTR pszTitle;
	LPCWSTR pszIconPath;
	LPCWSTR pszConfig;
	POINT_PTR ptInitialCaret;
	UINT nID;
	UINT nEncoding;
	UINT nFlags;
} TEMP_INFO;
```

## 成员

`cbSize`

用字节数表示该数据结构的大小。把这个构成部分设为 sizeof( TEMP\_INFO ) 在发送 [EE\_EDIT\_TEMP](../message/ee_edit_temp) 消息前。

`pszTempText`

指定要打开一个新文档的内存中的临时文本。

`pszTitle`

指定新文档的标题。不能指定 NULL。

`pszIconPath`

指定用于新文档的图标的路径以及文件名。如果没有图标，请指定空字符串 (`L""`)。不能指定 NULL。

`pszConfig`

指定新文档应使用的配置名称。

`ptInitialCaret`

用逻辑坐标指定初始光标位置。如果你不想移动光标，请将两个成员都设置为 INT\_MIN。

`nID`

当你想要激活、保存或关闭临时文本时，指定一个 ID。

`nEncoding`

指定文件的编码。

`nFlags`

指定下列值之一。

| 值 | 含义 |
| --- | --- |
| TEMP\_INFO\_OPEN | 打开一个临时文本如果 nID 为零。激活已存在的临时文本如果 nID 不是零。 |
| TEMP\_INFO\_CLOSE | 关闭用 nID 指定的临时文本。 |
| TEMP\_INFO\_SAVE | 如果用 nID 指定的临时文本已修改，则将其保存。 |
| TEMP\_INFO\_NO\_ID | 打开一个临时文本文件，不设置 ID。使用此标志打开的文档可以在用户选择 **“文件”** 菜单中的 **“另存为”** 时保存到文件中。标题和图标会被忽略。 |

在 [EVENT\_TEMP\_SAVING](../event/index) 事件中，保存文本时，此字段为 0；因正在关闭而保存文本时，此字段为 TEMP\_INFO\_CLOSED；由 nID 指定的临时文本被关闭时，此字段为 TEMP\_INFO\_QUIT。如果是 TEMP\_INFO\_QUIT，`pszTempText` 为 NULL。[EE\_EDIT\_TEMP](../message/ee_edit_temp) 消息会忽略 TEMP\_INFO\_QUIT。

## 版本

支持 EmEditor 9.00 或之后的版本.
