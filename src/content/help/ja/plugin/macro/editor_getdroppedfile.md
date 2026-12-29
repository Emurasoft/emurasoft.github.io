# Editor\_GetDroppedFile

最近ドロップされたファイルを取得します。このインライン関数を使うか、または [EE\_GET\_DROPPED\_FILE メッセージ](../message/ee_get_dropped_file) を直接送ることができます。

```cpp
UINT Editor_GetDroppedFile( HWND hwnd, int nIndex, LPWSTR pszBuf );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nIndex`

ドロップされたファイルのインデックスを指定します。0 を基底とするインデックスを指定します。-1 を指定すると、ドロップされたファイルの数を取得します。

`pszBuf`

ドロップされたファイル名を取得するバッファーを指定します。バッファーは、少なくとも MAX\_PATH 文字の大きさが必要です。nIndex に -1
を指定した場合、このパラメーターには NULL を指定することができます。

## 戻り値

指定したインデックスのドロップされたファイルが存在する場合は 0 以外の値を返します。nIndex に -1
を指定すると、ドロップされたファイルの数を取得します。

## 例

次の例では、ウィンドウにドロップされたファイルのパスを挿入します。`UseDroppedFiles` が TRUE を返すため、EmEditor はファイルを開きません。この関数がない場合、EmEditor はイベントを送る前にファイルを開くため、パスは最後に開いたファイルに挿入されます。[ドロップされたファイルを処理する (チュートリアル)](../tutorial/dropped_files)を参照してください。

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & EVENT_DROPPED ){
		const UINT nCount = Editor_GetDroppedFile( hwndView, -1, NULL );
		for( UINT i = 0; i < nCount; i++ ){
			WCHAR szPath[MAX_PATH] = { 0 };
			Editor_GetDroppedFile( hwndView, i, szPath );
			Editor_InsertW( hwndView, szPath );
			Editor_InsertW( hwndView, L"\r\n" );
		}
	}
}

BOOL CMyFrame::UseDroppedFiles( HWND /*hwndView*/ )
{
	return TRUE;
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Version 8.00 以上で利用できます。
