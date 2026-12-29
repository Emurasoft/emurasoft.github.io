# Editor\_GetMargin

折り返し桁数を返します。このインライン関数を使うか、または [EE\_GET\_MARGIN](../message/ee_get_margin) メッセージを直接送ることができます。

```cpp
UINT_PTR Editor_GetMargin( HWND hwnd );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

## 戻り値

現在の折り返し桁数を返します。普通行と引用行とで桁数が違う場合は、どちらか大きいほうを返します。ウィンドウの右端で折り返している場合は、ウィンドウの大きさによって値が決まります。

行が折り返されていない場合、戻り値は折り返し桁数ではありません。それまでに表示された最も幅の広い行によって値が決まります。

## 例

次の例では、行を折り返す桁数を表示します。行が折り返されている時に使用してください。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"The margin is %Iu characters.", Editor_GetMargin( hwndView ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
