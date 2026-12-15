# Editor\_SetSelType

设置选区状态的类型。你能直接用该内联函数或明确地发送
[EE\_SET\_SEL\_TYPE 消息](../message/ee_set_sel_type)。

```cpp
void Editor_SetSelType( HWND hwnd, UINT nSelType );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nSelType`

你能指定一个下列值的组合。但是，SEL\_TYPE\_NONE、SEL\_TYPE\_CHAR、SEL\_TYPE\_LINE、SEL\_TYPE\_BOX 不能组合。只有 SEL\_TYPE\_KEYBOARD 可以与 SEL\_TYPE\_NONE、SEL\_TYPE\_CHAR、SEL\_TYPE\_LINE 或 SEL\_TYPE\_BOX 组合。

|     |     |
| --- | --- |
| SEL\_TYPE\_NONE | 没有选择。 |
| SEL\_TYPE\_CHAR | 流选择模式。 |
| SEL\_TYPE\_LINE | 行选择模式。 |
| SEL\_TYPE\_BOX | 垂直选择模式。 |
| SEL\_TYPE\_KEYBOARD | 指定键盘选择模式。这个值能与另一个值进行组合。 |

## 返回值

不使用。
