# Editor\_SetModified

文書が更新されているかどうかのフラグを設定します。このインライン関数を使うか、または
[EE\_SET\_MODIFIED メッセージ](../message/ee_set_modified) を直接送ることができます。

```cpp
void Editor_SetModified( HWND hwnd, BOOL bModified );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`bModified`

更新されている状態にするには TRUE を、更新されていない状態にするには FALSE を指定します。

## 戻り値

戻り値は利用されません。

## 例

次の例では、文書の更新状態を変えずに、文書の先頭に 1 行を挿入します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const BOOL bModified = Editor_GetModified( hwndView );
	POINT_PTR pt = { 0, 0 };
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	Editor_InsertW( hwndView, L"-- For review only --\r\n" );
	Editor_SetModified( hwndView, bModified );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
