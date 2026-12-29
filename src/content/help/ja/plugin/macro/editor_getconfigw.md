# Editor\_GetConfigW

現在アクティブな文書に選択されている構成の名前をUnicode文字列で取得します。このインライン関数を使うか、または
[EE\_GET\_CONFIGW](../message/ee_get_configw) メッセージを直接送ることができます。

タブの桁数など、構成のプロパティを読み取る方法については、[EmEditor の設定を取得、変更する (チュートリアル)](../tutorial/editor_settings)を参照してください。

```cpp
void Editor_GetConfigW( HWND hwnd, LPWSTR szConfigName );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`szConfigName`

構成の名前を取得するバッファーを指定します。バッファーは、ヌル文字 ('\\0') を含めて MAX\_CONFIG\_NAME の長さ(文字数)を確保します。

## 戻り値

戻り値は利用されません。

## 例

次の例では、文書の構成の名前を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = { 0 };
	Editor_GetConfigW( hwndView, szConfig );
	MessageBoxW( hwndView, szConfig, L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
