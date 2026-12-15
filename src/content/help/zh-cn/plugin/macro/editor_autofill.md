# Editor\_AutoFill

对 CSV 文档执行自动填充或快速填充操作。你能直接用该内联函数或明确地发送 [EE\_AUTOFILL](../message/ee_autofill) 消息。

```cpp
HRESULT Editor_AutoFill( HWND hwnd, AUTOFILL_INFO* pInfo );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pInfo`

指针指向 [AUTOFILL\_INFO](../structure/autofill_info) 结构。

## 返回值

如果消息成功，则返回值可以是以下值的组合。返回值 0 意味着消息无法检测到模式以完成自动填充或快速填充操作。负值表示消息失败。文档必须处于 CSV 单元格选择模式，否则返回值为 E\_FAIL。

| 值 | 含义 |
| --- | --- |
| S\_FILL\_COPY | 将源范围中的值复制到目标范围，必要时重复。 |
| S\_FILL\_SERIES | 将源范围中的值作为一序列扩展到目标范围。 |
| S\_FILL\_FLASH | 执行快速填充操作，即根据检测到的模式将源范围中的值扩展到目标范围。该标志仅适用于垂直方向。 |

## 支持版本

支持 EmEditor 17.5 或之后的版本。
