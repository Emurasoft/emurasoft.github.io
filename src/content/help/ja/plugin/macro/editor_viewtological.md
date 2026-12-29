# Editor\_ViewToLogical

表示座標を論理座標に変換します。このインライン関数を使うか、または [EE\_VIEW\_TO\_LOGICAL メッセージ](../message/ee_view_to_logical) を直接送ることができます。

```cpp
void Editor_ViewToLogical( HWND hwnd, const POINT_PTR* pptView, POINT_PTR* pptLogical );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pptView`

表示座標を指定した [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。

`pptLogical`

変換後の論理座標を受け取る [POINT\_PTR 構造体](../structure/point_ptr) へのポインターを指定します。

## 戻り値

戻り値は利用されません。

## 例

次の例では、ウィンドウの一番上に表示されている論理行を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptView, ptLogical;
	Editor_GetScrollPos( hwndView, &ptView );
	ptView.x = 0;
	Editor_ViewToLogical( hwndView, &ptView, &ptLogical );
	WCHAR sz[80];
	swprintf_s( sz, L"The first visible line is line %Id.", ptLogical.y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
