# SEL\_INFO

[EE\_GET\_MULTI\_SEL](../message/ee_get_multi_sel) メッセージ ( [Editor\_GetMultiSel](../macro/editor_getmultisel)
インライン関数) および [EE\_SET\_MULTI\_SEL](../message/ee_set_multi_sel) メッセージ ( [Editor\_SetMultiSel](../macro/editor_setmultisel) インライン関数) で使用します。

```cpp
typedef struct _SEL_INFO {
	size_t cbSize;
	POINT_PTR ptStart;
	POINT_PTR ptEnd;
	POINT_PTR ptCaret;
} SEL_INFO;
```

## フィールド

`cbSize`

sizeof( SEL\_INFO ) を指定する必要があります。

`ptStart`

選択開始位置を指定します。

`ptEnd`

選択終了位置を指定します。

`ptCaret`

選択範囲のカーソル位置を指定します。選択範囲を設定する場合は、`ptStart` から `ptEnd` までの位置である必要があります。

位置は、論理座標 (POS\_LOGICAL\_W) で、0 から始まります。

## バージョン

Version 13 以上で利用できます。`cbSize` と `ptCaret` フィールドは Version 20.2 で追加されました。
