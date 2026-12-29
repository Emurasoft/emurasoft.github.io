# Editor\_LogicalToView

論理座標を表示座標に変換します。このインライン関数を使うか、または [EE\_LOGICAL\_TO\_VIEW メッセージ](../message/ee_logical_to_view) を直接送ることができます。

```cpp
void Editor_LogicalToView( HWND hwnd, POINT_PTR* pptLogical, POINT_PTR* pptView );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pptLogical`

論理座標を指定した [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。

`pptView`

変換後の表示座標を受け取る [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。

## 戻り値

戻り値は利用されません。

## 例

次の例では、カーソルのある行を、論理座標と表示座標で表示します。行が折り返されている場合、この 2 つは異なります。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptLogical, ptView;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &ptLogical );
	Editor_LogicalToView( hwndView, &ptLogical, &ptView );
	WCHAR sz[80];
	swprintf_s( sz, L"Logical line: %Id, display line: %Id", ptLogical.y + 1, ptView.y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
