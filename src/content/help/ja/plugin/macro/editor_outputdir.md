# Editor\_OutputDir

アウトプット バーにカレント ディレクトリを設定します。このインライン関数を使うか、または
[EE\_OUTPUT\_DIRメッセージ](../message/ee_output_dir) を直接送ることができます。

```cpp
BOOL Editor_OutputDir( HWND hwnd, LPCWSTR pszCurrDir );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pszCurrDir`

カレント ディレクトリを指定します。この情報は、テキストがカレント ディレクトリからしかジャンプできない相対パスを含む場合に必要です。

## 戻り値

戻り値は利用されません。

## 例

次の例では、コンパイラーのメッセージをアウトプット バーに書き込みます。ファイル名にパスが含まれていないため、ダブルクリックでファイルに移動するには、カレント ディレクトリの指定が必要です。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_OutputDir( hwndView, L"C:\\Projects\\Hello" );
	Editor_OutputString( hwndView, L"main.cpp(12): error C2065: 'x': undeclared identifier\r\n", FLAG_OPEN_OUTPUT );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Version 7.00 以上で利用できます。
