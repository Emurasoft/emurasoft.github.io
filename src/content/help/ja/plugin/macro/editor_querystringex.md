# Editor\_QueryStringEx

指定するコマンドに関連する文字列を取得します。このインライン関数は MAX\_PATH 文字を超える長いファイル パスをサポートしています。このインライン関数を使うか、または
[EE\_QUERY\_STRING\_EX メッセージ](../message/ee_query_string_ex) を直接送ることができます。

```cpp
HRESULT Editor_QueryStringEx( HWND hwnd, UINT nCmdID, LPWSTR pBuf, UINT cchBuf, UINT nFlags );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nCmdID`

文字列を取得したいコマンドを整数の ID で指定します。次のコマンドを使用することができます。外部ツール、最近閉じたファイル、ピン留めされたファイルとフォルダー、お気に入り、マーカー、クリップボード履歴など、その他のコマンドの一覧からも文字列を取得できます。詳しくは、 [コマンド リファレンス](../../cmd/index) を参照してください。

| nID | コマンド名 | 戻り値 |
| --- | --- | --- |
| 4609 から 4609 + 63 まで | [最近使ったファイルの一覧](../../cmd/file/file_mru_file1) | ファイルのパスと名前 |
| 4864 から 4864 + 63 まで | [最近使ったファイルの挿入用一覧](../../cmd/insert/file_mru_insert1) | ファイルのパスと名前 |
| 4992 から 4992 + 63 まで | [最近使ったフォルダーの一覧](../../cmd/file/file_mru_folder1) | ファイルのパスと名前 |
| 5376 から 5376 + 255 まで | [文書の一覧](../../cmd/window/window_menu) | ウィンドウ タイトル |
| 5632 から 5632 + 255 まで | [プラグインの一覧](../../cmd/tools/plug_in1) | プラグインのファイル名 |
| 6656 から 6656 + 255 まで | [読み直しエンコードの一覧](../../cmd/file/file_reload_defined) | エンコード名 |
| 7680 から 7680 + 255 まで | [保存エンコードの一覧](../../cmd/file/file_save_defined) | エンコード名 |
| 9216 から 9216 + 1023 まで | [マイ マクロの一覧](../../cmd/macros/macro1) | マクロのパスと名前 |

表には、長いバージョンを示しています。短いバージョンは、プラグインの名前、マクロのタイトル、またはパスを除いたファイル名です。

`pBuf`

文字列を取得するバッファーを指定します。

`cchBuf`

バッファーのサイズを文字数で指定します。バッファーは少なくとも MAX\_PATH 文字の大きさが必要です。

`nFlags`

次のいずれかの値を指定します。

| 値 | 説明 |
| --- | --- |
| QUERY\_STRING\_LONG\_TITLE | 長いバージョンの文字列が必要なことを示します。 |
| QUERY\_STRING\_SHORT\_TITLE | 短いバージョンの文字列が必要なことを示します。 |

## 戻り値

成功すると S\_OK を返します。それ以外の場合は負の値を返します。

## 例

次の例では、\[プラグイン\] メニューにあるプラグインの名前を表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	const int nCount = (int)Editor_Info( hwndView, EI_GET_CMD_LIST_SIZE, EEID_PLUG_IN1 );
	for( int i = 0; i < nCount; i++ ){
		WCHAR szName[MAX_PATH] = { 0 };
		if( SUCCEEDED( Editor_QueryStringEx( hwndView, EEID_PLUG_IN1 + i, szName, _countof( szName ), QUERY_STRING_SHORT_TITLE ) ) ){
			str += szName;
			str += L"\n";
		}
	}
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Professional Version 20.6 以上で利用できます。
