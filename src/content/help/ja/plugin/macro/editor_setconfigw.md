# Editor\_SetConfigW

現在アクティブな文書の構成を、Unicode文字列で指定する名前の構成に変更します。このインライン関数を使うか、または
[EE\_SET\_CONFIGW メッセージ](../message/ee_set_configw) を直接送ることができます。

```cpp
BOOL Editor_SetConfigW( HWND hwnd, LPWSTR szConfigName );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`szConfigName`

構成の名前を指定します。

## 戻り値

指定した構成が存在し、選択された場合は TRUE を返します。それ以外の場合は FALSE を返します。

## 例

次の例では、文書の構成を HTML に変更します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = L"HTML";
	if( !Editor_SetConfigW( hwndView, szConfig ) ){
		MessageBoxW( hwndView, L"The configuration is not found.", L"My Plug-in", MB_OK );
	}
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 3.00 以上で利用できます。
