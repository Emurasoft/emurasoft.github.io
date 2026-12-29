# Editor\_SetMultiSel

複数選択が利用可能な場合、指定する選択の情報を設定します。このインライン関数を使うか、または [EE\_SET\_MULTI\_SEL](../message/ee_set_multi_sel) メッセージを直接送ることができます。

```cpp
UINT_PTR Editor_SetMultiSel( HWND hwnd, UINT_PTR iSel, const SEL_INFO* pSelInfo );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`iSel`

情報を設定する選択の 0 を基底とするインデックスを指定します。選択は、文書の先頭から順に並んでいます。

`pSelInfo`

[SEL\_INFO 構造体](../structure/sel_info) へのポインターを指定します。

## 戻り値

指定した選択に関する情報を設定したら TRUE を返します。選択が複数選択モードでない場合、またはエラーが発生すると、FALSE を返します。高速ビュー モードの場合も FALSE を返します。新しい選択が他の選択と重なる場合は、1 つにまとめられ、選択の個数が減ります。選択を他の選択を越えて移動すると、インデックスが変わります。

## 例

次の例では、複数の選択範囲を、それぞれ 1 文字ずつ短くします。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nCount = Editor_GetMultiSel( hwndView, (UINT_PTR)-1, NULL );
	for( UINT_PTR i = 0; i < nCount; i++ ){
		SEL_INFO si = { 0 };
		si.cbSize = sizeof( si );
		if( Editor_GetMultiSel( hwndView, i, &si ) && si.ptEnd.x > si.ptStart.x ){
			si.ptEnd.x--;
			si.ptCaret = si.ptEnd;
			Editor_SetMultiSel( hwndView, i, &si );
		}
	}
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 20.2 以上で利用できます。
