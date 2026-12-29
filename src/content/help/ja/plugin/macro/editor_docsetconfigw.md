# Editor\_DocSetConfigW

指定する文書の構成を、Unicode文字列で指定する名前の構成に変更します。このインライン関数を使うか、または
[EE\_SET\_CONFIGW メッセージ](../message/ee_set_configw) を直接送ることができます。

```cpp
BOOL Editor_DocSetConfigW( HWND hwnd, int iDoc, LPWSTR szConfigName );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`iDoc`

対象となる文書のタブを、0 を基底とするインデックスで指定します。タブの分割ウィンドウに 2 つの文書がある場合は、アクティブな文書を対象とします。-1 を指定すると、現在アクティブな文書を対象とします。

`szConfigName`

構成の名前を指定します。

## 戻り値

指定した構成が存在して選択された場合は TRUE を返します。そうでなければ FALSE を返します。

## 例

次の例では、すべてのタブの文書の構成を Text に変更します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = L"Text";
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_TAB_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		Editor_DocSetConfigW( hwndView, i, szConfig );
	}
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 5.00 以上で利用できます。
