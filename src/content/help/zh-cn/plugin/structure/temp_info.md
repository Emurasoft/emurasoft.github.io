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

用字节数表示该数据结构的大小。在发送 [EE\_EDIT\_TEMP](../message/ee_edit_temp) 消息之前，把这个成员设为 sizeof( TEMP\_INFO )。

`pszTempText`

指定内存中要作为新文档打开的临时文本。不能指定 NULL。要打开空文档，请指定空字符串 (`L""`)。

`pszTitle`

指定新文档的标题。不能指定 NULL。

`pszIconPath`

指定用于新文档的图标的路径以及文件名。如果没有图标，请指定空字符串 (`L""`)。不能指定 NULL。

`pszConfig`

指定新文档应使用的配置名称。如果为 NULL 或该配置不存在，则使用新文件的配置。

`ptInitialCaret`

用逻辑坐标指定初始光标位置。如果你不想移动光标，请将两个成员都设置为 INT\_MIN。

`nID`

当你想要激活、保存或关闭临时文本时，指定一个 ID。在这些情况下，ID 不能为 0。

`nEncoding`

指定文件的编码。如果为 0，则使用新文件的编码。

`nFlags`

指定下列值之一。

| 值 | 含义 |
| --- | --- |
| TEMP\_INFO\_OPEN | 如果 nID 为零，打开一个临时文本。如果 nID 不是零，激活已存在的临时文本。 |
| TEMP\_INFO\_CLOSE | 关闭用 nID 指定的临时文本。 |
| TEMP\_INFO\_SAVE | 如果用 nID 指定的临时文本已修改，则将其保存。 |
| TEMP\_INFO\_NO\_ID | 打开一个临时文本文件，不设置 ID。使用此标志打开的文档可以在用户选择 **“文件”** 菜单中的 **“另存为”** 时保存到文件中。标题和图标会被忽略。支持 Version 25.4.3 或之后的版本。 |
| TEMP\_INFO\_ALLOW\_SAVE\_AS | 可以与 TEMP\_INFO\_OPEN 组合使用。文档保留其 ID，但 **“文件”** 菜单中的 **“保存”** 和 **“另存为”** 会保存到文件，而不是发回文本。已保存的文档不再是临时文本。支持 Version 26.5.1 或之后的版本。 |

在 [EVENT\_TEMP\_SAVING](../event/index) 事件中，保存文本时，此字段为 0；因正在关闭而保存文本时，此字段为 TEMP\_INFO\_CLOSED；由 nID 指定的临时文本被关闭时，此字段为 TEMP\_INFO\_QUIT。如果是 TEMP\_INFO\_QUIT，`pszTempText` 为 NULL。[EE\_EDIT\_TEMP](../message/ee_edit_temp) 消息会忽略 TEMP\_INFO\_QUIT。

## 版本

支持 EmEditor 9.00 或之后的版本。
