# Editor\_Help

指定するヘルプのページを表示します。このインライン関数を使うか、または
[EE\_HELP メッセージ](../message/ee_help) を直接送ることができます。

```cpp
void Editor_Help( HWND hwnd, LPCWSTR szPageURL );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`szPageURL`

表示するヘルプのページのURLを指定します。

## 戻り値

戻り値は利用されません。

## 例

次の例では、EmEditor がヘルプの表示に使用する設定で、Web ページを開きます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Help( hwndView, L"https://www.emeditor.com/" );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Version 7.00 以上で利用できます。
