# Editor\_SetSelTypeEx

選択状態の種類を設定します。このインライン関数を使うか、または [EE\_SET\_SEL\_TYPE メッセージ](../message/ee_set_sel_type) を使うことができます。

```cpp
void Editor_SetSelTypeEx( HWND hwnd, BOOL bNeedAlways, UINT nSelType );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`bNeedAlways`

TRUE の場合は、選択されていなくても、選択状態の種類を設定できます。FALSE の場合は、SEL\_TYPE\_NONE を指定すると選択を解除します。

`nSelType`

次の値の組み合わせになります。SEL\_TYPE\_NONE、SEL\_TYPE\_CHAR、SEL\_TYPE\_LINE および SEL\_TYPE\_BOX
は同時に指定することはできません。それぞれの値は、SEL\_TYPE\_KEYBOARD または SEL\_TYPE\_KEEP と組み合わせて指定できます。

| 値 | 説明 |
| --- | --- |
| SEL\_TYPE\_NONE | 選択されていません (bNeedAlways = TRUE の場合) |
| SEL\_TYPE\_CHAR | 文字単位で通常に選択されています |
| SEL\_TYPE\_LINE | 行単位で選択されています |
| SEL\_TYPE\_BOX | 箱型選択されています |
| SEL\_TYPE\_KEYBOARD | キーボードで選択されています |
| SEL\_TYPE\_KEEP | \[文字選択を開始\] または \[行選択を開始\] をもう一度選択したときのように、カーソル キーで選択せずにカーソルを移動しても選択を保持します。この値は複数選択が有効な場合のみ有効で、SEL\_TYPE\_KEYBOARD も指定されている場合は無視されます。 |

## 戻り値

戻り値は利用されません。

## 例

次の例では、カーソルのある行を行単位で選択します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_VIEW, &pt );
	Editor_SetSelTypeEx( hwndView, TRUE, SEL_TYPE_LINE | SEL_TYPE_KEYBOARD );
	pt.y++;
	Editor_SetCaretPosEx( hwndView, POS_VIEW, &pt, TRUE );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 3.00 以上で利用できます。ただし、bNeedAlways は、Version 5.00 以上で利用できます。Version 5.00 未満では、bNeedAlways は常に FALSE を指定することになります。
