# Editor\_DocGetModified

指定する文書が更新されているかどうかのフラグを取得します。このインライン関数を使うか、または
[EE\_GET\_MODIFIED](../message/ee_get_modified) メッセージを直接送ることができます。

```cpp
BOOL Editor_DocGetModified( HWND hwnd, int iDoc );
BOOL Editor_DocGetModified( HWND hwnd, HEEDOC hDoc );
```

`hDoc` を指定するオーバーロードは、C++ でのみ利用できます。

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`iDoc`

対象となる文書のタブを、0 を基底とするインデックスで指定します。タブの分割ウィンドウに 2 つの文書がある場合は、アクティブな文書を対象とします。-1 を指定すると、現在アクティブな文書を対象とします。

`hDoc`

対象となる文書へのハンドルを指定します。NULL を指定すると、現在アクティブな文書を対象とします。

## 戻り値

更新されている場合は TRUE を、更新されていない場合は FALSE を返します。

## 例

次の例では、変更されている文書の数を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	int nModified = 0;
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_REAL_DOC_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		HEEDOC hDoc = (HEEDOC)Editor_Info( hwndView, EI_INDEX_TO_DOC_REAL, i );
		if( Editor_DocGetModified( hwndView, hDoc ) )  nModified++;
	}
	WCHAR sz[80];
	swprintf_s( sz, L"%d of %d documents are modified.", nModified, nDocs );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Professional Version 5.00 以上で利用できます。
