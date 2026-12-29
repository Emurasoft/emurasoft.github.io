# Editor\_DoIdle

ツール バー、タイトル、タブなどの表示更新を行います。このインライン関数を使うか、または [EE\_DO\_IDLE](../message/ee_do_idle) メッセージを直接送ることができます。

```cpp
void Editor_DoIdle( HWND hwnd, BOOL bResetTab );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウハンドルを指定します。

`bResetTab`

タブをリセットします。

## 戻り値

戻り値は利用されません。

## 例

次の例では、1 から 5 までの数字を挿入し、1 つ挿入するたびにツール バーとタイトルの表示を更新します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	for( int i = 1; i <= 5; i++ ){
		WCHAR sz[20];
		swprintf_s( sz, L"%d ", i );
		Editor_InsertW( hwndView, sz );
		Editor_DoIdle( hwndView, FALSE );
		Sleep( 200 );
	}
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
