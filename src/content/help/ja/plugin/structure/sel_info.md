# SEL\_INFO

[EE\_GET\_MULTI\_SEL](../message/ee_get_attr) メッセージ ( [Editor\_GetMultiSel](../macro/editor_getmultisel)
インライン関数) で使用します。

```cpp
typedef struct _SEL_INFO {
	size_t cbSize;
	POINT_PTR ptStart;
	POINT_PTR ptEnd;
	POINT_PTR ptCaret;
} SET_INFO;
```

## フィールド

`cbSize`

sizeof( SEL\_INFO ) を指定する必要があります。

`ptStart`

選択開始位置を指定します。

`ptEnd`

選択終了位置を指定します。

`ptEnd`

カーソル位置を指定します。

## バージョン

Version 13 以上で利用できます。
