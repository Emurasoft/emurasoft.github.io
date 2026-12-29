# EE\_SET\_SEL\_TYPE

選択状態の種類を設定します。このメッセージを直接送るか、または [Editor\_SetSelType インライン関数](../macro/editor_setseltype) または [Editor\_SetSelTypeEx インライン関数](../macro/editor_setseltypeex) を使うことができます。

```cpp
EE_SET_SEL_TYPE
wParam = (WPARAM) (BOOL) bNeedAlways;
lParam = (LPARAM) nSelType;
```

## パラメーター

`bNeedAlways`

このパラメーターは、`nSelType` が SEL\_TYPE\_NONE の場合のみ有効です。FALSE の場合は、選択を解除します。TRUE の場合は、選択モードのみがリセットされ、選択されているテキストは選択されたままになります。

`nSelType`

次の値の組み合わせになります。SEL\_TYPE\_NONE、SEL\_TYPE\_CHAR、SEL\_TYPE\_LINE および SEL\_TYPE\_BOX
は同時に指定することはできません。それぞれの値は、SEL\_TYPE\_KEYBOARD または SEL\_TYPE\_KEEP と組み合わせて指定できます。bNeedAlways が FALSE の場合、SEL\_TYPE\_SELECTED は使用されません。

| 値 | 説明 |
| --- | --- |
| SEL\_TYPE\_NONE | 選択されていません (bNeedAlways = TRUE の場合)`bNeedAlways` を参照してください。 |
| SEL\_TYPE\_CHAR | 文字単位で通常に選択されています |
| SEL\_TYPE\_LINE | 行単位で選択されています |
| SEL\_TYPE\_BOX | 箱型選択されています |
| SEL\_TYPE\_KEYBOARD | キーボードで選択されています |
| SEL\_TYPE\_KEEP | \[文字選択を開始\] または \[行選択を開始\] をもう一度選択したときのように、カーソル キーで選択せずにカーソルを移動しても選択を保持します。この値は複数選択が有効な場合のみ有効で、SEL\_TYPE\_KEYBOARD も指定されている場合は無視されます。 |

## 戻り値

戻り値は利用されません。

## バージョン

Version 3.00 以上で利用できます。ただし、bNeedAlways は、Version 5.00 以上で利用できます。Version 5.00 未満では、bNeedAlways は常に FALSE とみなされます。
