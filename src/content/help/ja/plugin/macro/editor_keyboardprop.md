# Editor\_KeyboardProp

指定したコマンド ID と構成のキーボード プロパティを表示します。このインライン関数を使うか、または
[EE\_KEYBOARD\_PROP メッセージ](../message/ee_keyboard_prop) を直接送ることができます。

```cpp
BOOL Editor_KeyboardProp( HWND hwnd, UINT nCmdID, LPCWSTR pszConfigName );
```

## パラメーター

`hwnd`

EmEditorのビューかフレームのウィンドウ ハンドルを指定します。

`nCmdID`

キーボード プロパティで最初に選択するコマンド ID を指定します。

`pszConfigName`

EmEditor が表示するキーボード プロパティの構成を指定します。NULL を指定すると、すべての構成のキーボードの設定が表示されます。

## 戻り値

キーボード プロパティで OK を選択すると TRUE を返します。キャンセルを選択すると FALSE を返します。

## 例

次の例では、\[上書き保存\] コマンドを選択した状態で、構成のキーボードの設定を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = { 0 };
	Editor_GetConfigW( hwndView, szConfig );
	Editor_KeyboardProp( hwndView, EEID_FILE_SAVE, szConfig );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
