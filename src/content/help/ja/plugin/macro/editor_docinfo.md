# Editor\_DocInfo

実行中の EmEditor または指定するドキュメントに関する情報の取得または設定を行います。このインライン関数を使うか、または
[EE\_INFO メッセージ](../message/ee_info) を直接送ることができます。

```cpp
LRESULT Editor_DocInfo( HWND hwnd, int iDoc, WPARAM nCmd, LPARAM lParam );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nCmd`

取得または設定する情報の種類を指定します。指定できるコマンドの一覧は、 [EE\_INFO メッセージ](../message/ee_info) を参照してください。

`iDoc`

操作対象のドキュメントのタブを、0 を基底とするインデックスで指定します。タブの分割ウィンドウに 2 つのドキュメントがある場合は、アクティブなドキュメントが操作対象になります。-1 を指定すると、現在アクティブなドキュメントが操作対象になります。

`lParam`

nCmd によって意味が異なります。

## 戻り値

nCmd によって意味が異なります。

## 例

次の例では、すべてのタブの文書のタイトルを表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_TAB_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		WCHAR szTitle[MAX_PATH] = { 0 };
		Editor_DocInfo( hwndView, i, EI_GET_SHORT_TITLEW, (LPARAM)szTitle );
		str += szTitle;
		str += L"\n";
	}
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 5.00 以上で利用できます。
