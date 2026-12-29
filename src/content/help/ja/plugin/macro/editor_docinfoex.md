# Editor\_DocInfoEx

実行中の EmEditor または指定するドキュメントに関する情報の取得または設定を行います。このインライン関数を使うか、または
[EE\_INFO\_EX メッセージ](../message/ee_info_ex) を直接送ることができます。

```cpp
LRESULT Editor_DocInfoEx( HWND hwnd, HEEDOC hDoc, UINT nCmd, LPARAM lParam );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nCmd`

取得または設定する情報の種類を指定します。指定できるコマンドの一覧は、 [EE\_INFO メッセージ](../message/ee_info) を参照してください。

`hDoc`

操作対象のドキュメントへのハンドルを指定します。NULL を指定すると、現在アクティブなドキュメントが操作対象になります。 `nCmd` によっては、このフィールドは使用されないこともあります。ドキュメントは、フレーム ウィンドウでまだ開かれている必要があります。

`lParam`

`nCmd` によって意味が異なります。

## 戻り値

`nCmd` によって意味が異なります。

## 例

次の例では、開いているすべての文書のパスを表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_REAL_DOC_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		HEEDOC hDoc = (HEEDOC)Editor_Info( hwndView, EI_INDEX_TO_DOC_REAL, i );
		WCHAR szPath[MAX_PATH] = { 0 };
		Editor_DocInfoEx( hwndView, hDoc, EI_GET_FILE_NAMEW, (LPARAM)szPath );
		str += szPath;
		str += L"\n";
	}
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 21.8 以上で利用できます。
