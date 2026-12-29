# Editor\_DocGetConfigW

指定する文書に選択されている構成の名前をUnicode文字列で取得します。このインライン関数を使うか、または
[EE\_GET\_CONFIGW](../message/ee_get_configw) メッセージを直接送ることができます。

```cpp
void Editor_DocGetConfigW( HWND hwnd, int iDoc, LPWSTR szConfigName );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`iDoc`

対象となる文書のタブを、0 を基底とするインデックスで指定します。タブの分割ウィンドウに 2 つの文書がある場合は、アクティブな文書を対象とします。-1 を指定すると、現在アクティブな文書を対象とします。

`szConfigName`

構成の名前を取得するバッファーを指定します。バッファーは、ヌル文字 ('\\0') を含めて MAX\_CONFIG\_NAME の長さ(文字数)を確保します。

## 戻り値

戻り値は利用されません。

## 例

次の例では、すべてのタブの文書の構成を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_TAB_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		WCHAR szConfig[MAX_CONFIG_NAME] = { 0 };
		Editor_DocGetConfigW( hwndView, i, szConfig );
		str += szConfig;
		str += L"\n";
	}
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Professional Version 5.00 以上で利用できます。
